"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, PhoneIncoming, Play, Volume2, VolumeX, X } from "lucide-react";

import { YouTubeShortFrame } from "@/components/YouTubeShortFrame";
import {
  COFFEE_TALK_VIDEO_ID,
  WELCOME_MODAL_EVENT,
  usePrefersReducedMotion,
  useYouTubeShort,
} from "@/lib/use-youtube-short";

/**
 * Welcome modal, shown once per browser session a few seconds after a visitor
 * lands on the site.
 *
 * - Desktop and tablet: a centred two-panel dialog, the "Coffee Talk" Short on
 *   the left (autoplays muted while open), the pitch on the right.
 * - Phones (≤767px): a bottom sheet that covers well under half the screen,
 *   so it never hides the page the visitor came for (Google's guidance on
 *   intrusive mobile pop-ups). The video only loads if they tap to watch it.
 *
 * Built on <dialog>: focus is trapped and restored, Escape closes it and the
 * page behind is inert. YouTube loads only when the dialog opens.
 */

const SEEN_KEY = "solara:welcome-modal-seen";
const OPEN_DELAY_MS = 3000;

// Conversion and confirmation pages: the modal would only get in the way.
const SKIP_ON = [
  "/book-a-demo",
  "/schedule-call",
  "/thank-you",
  "/booking-confirmed",
  "/contact",
  "/privacy-policy",
  "/terms-conditions",
];

const FIXES = [
  "After-hours and lunchtime calls going to voicemail",
  "Staff stuck on the phone instead of at the front desk",
  "No-shows and empty slots in the schedule",
  "Overdue patients who never get a recall call",
];

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };
const track = (event: string) => (window as DataLayerWindow).dataLayer?.push({ event });

export function WelcomeModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  const [open, setOpen] = useState(false);
  const [everOpened, setEverOpened] = useState(false); // keeps the iframe once loaded
  const [isPhone, setIsPhone] = useState(false);
  const [phoneVideo, setPhoneVideo] = useState(false); // phone: visitor chose to watch
  const reducedMotion = usePrefersReducedMotion();

  const mounted = everOpened && (!isPhone || phoneVideo);
  const player = useYouTubeShort({
    mounted,
    active: open && (!isPhone || phoneVideo),
    autoplay: !reducedMotion || phoneVideo,
  });

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsPhone(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Once per session, a few seconds into the visit. The path is checked again
  // when the timer fires, in case the visitor has moved to a skipped page.
  useEffect(() => {
    const skipped = () => {
      const path = window.location.pathname.replace(/\/+$/, "") || "/";
      return SKIP_ON.some((p) => path === p || path.startsWith(`${p}/`));
    };
    if (skipped()) return;
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return;
    } catch {
      return; // storage blocked: don't risk showing it on every page
    }
    const timer = window.setTimeout(() => {
      if (skipped()) return;
      // Don't stack on top of another open dialog (chat, voice bot, etc.).
      if (document.querySelector("dialog[open], [role='dialog'][aria-modal='true']")) return;
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* ignore */
      }
      setEverOpened(true);
      setOpen(true);
      track("welcome_modal_open");
    }, OPEN_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  // Keep the native dialog in step with state.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      // Start focus on Close, not inside the YouTube iframe, where Escape
      // would never reach the dialog.
      closeButton.current?.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Lock page scroll while open (the home page also runs Lenis, which
  // `data-lenis-prevent` on the dialog keeps out).
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    // Lets other players on the page (the home page Coffee Talk section)
    // pause, so two videos never play at once.
    window.dispatchEvent(new CustomEvent(WELCOME_MODAL_EVENT, { detail: true }));
    return () => {
      html.style.overflow = prev;
      window.dispatchEvent(new CustomEvent(WELCOME_MODAL_EVENT, { detail: false }));
    };
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  return (
    <dialog
      ref={dialogRef}
      data-lenis-prevent
      aria-labelledby="welcome-modal-title"
      aria-describedby="welcome-modal-desc"
      onClose={close}
      onCancel={close}
      // A click on the backdrop lands on the <dialog> itself.
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className="welcome-modal m-auto max-h-[calc(100svh-2rem)] w-[min(100%-2rem,880px)] max-w-none overflow-visible bg-transparent p-0 text-slate-900 backdrop:bg-slate-950/55 max-md:mb-0 max-md:max-h-none max-md:w-full"
    >
      {everOpened && (
        <div className="relative grid overflow-hidden rounded-[28px] bg-[#FAF8F4] shadow-[0_40px_100px_-30px_rgba(15,23,42,0.55)] max-md:max-h-[85svh] max-md:overflow-y-auto max-md:rounded-b-none md:grid-cols-[auto_minmax(0,1fr)]">
          {/* ── Video panel (desktop / tablet) ── */}
          <div className="hidden flex-col items-center gap-4 bg-slate-950 p-4 md:flex">
            <div className="w-[calc(min(72svh,560px)*9/16)] overflow-hidden rounded-[20px]">
              <YouTubeShortFrame
                videoId={COFFEE_TALK_VIDEO_ID}
                title="Coffee Talk: a dentist shows a friend how Solara runs his front desk"
                mounted={mounted && !isPhone}
                attachIframe={player.attachIframe}
                onIframeLoad={player.onIframeLoad}
                ready={player.ready}
                started={player.started}
                onPlay={player.playWithSound}
                showPlayIcon={reducedMotion}
              />
            </div>
            <button
              type="button"
              onClick={player.toggleSound}
              disabled={!player.ready}
              aria-pressed={!player.muted}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-bold text-white transition-colors hover:border-white/40 disabled:opacity-50"
            >
              {player.muted ? (
                <>
                  <VolumeX className="h-4 w-4 text-[#FF8A78]" aria-hidden /> Tap for sound
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4 text-[#FF8A78]" aria-hidden /> Sound on
                </>
              )}
            </button>
          </div>

          {/* ── Pitch ── */}
          <div className="relative flex min-w-0 flex-col justify-center p-6 min-[576px]:p-8 md:p-10">
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              ref={closeButton}
              className="absolute top-3 right-3 grid h-11 w-11 place-items-center rounded-full text-slate-500 transition-colors hover:bg-slate-900/5 hover:text-slate-900"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>

            {/* Graphic device: the call that would have gone to voicemail. */}
            <div className="mb-6 flex w-fit max-w-[calc(100%-3rem)] items-center gap-3 rounded-2xl border border-slate-900/8 bg-white py-2.5 pr-4 pl-2.5 max-md:hidden">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
                <PhoneIncoming className="h-4 w-4" aria-hidden />
              </span>
              <span className="min-w-0 text-[13px] leading-tight">
                <span className="block font-semibold text-slate-500">Incoming call · 9:42 PM</span>
                <span className="block font-bold text-slate-900">Answered by Solara</span>
              </span>
              <span className="relative ml-1 flex h-2.5 w-2.5 shrink-0" aria-hidden>
                <span className="absolute inset-0 rounded-full bg-emerald-500 motion-safe:animate-ping motion-safe:opacity-60" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
            </div>

            <h2
              id="welcome-modal-title"
              className="max-w-[15ch] font-display text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-[1.08] font-bold tracking-tight text-balance max-md:max-w-none max-md:pr-10"
            >
              Never miss a patient call <span className="text-[#E5482F]">again.</span>
            </h2>

            <p
              id="welcome-modal-desc"
              className="mt-4 max-w-[46ch] text-base leading-relaxed text-pretty text-slate-600 max-md:hidden"
            >
              Solara is the AI front office for dental practices. It answers, books and follows up,
              so your team can focus on the patients in the chair.
            </p>

            {/* Phone: a small poster that opens the video on tap. */}
            {isPhone && (
              <div className="mt-5">
                {phoneVideo ? (
                  <div className="mx-auto w-[min(100%,240px)] overflow-hidden rounded-[20px] bg-slate-950">
                    <YouTubeShortFrame
                      videoId={COFFEE_TALK_VIDEO_ID}
                      title="Coffee Talk: a dentist shows a friend how Solara runs his front desk"
                      mounted={mounted}
                      attachIframe={player.attachIframe}
                      onIframeLoad={player.onIframeLoad}
                      ready={player.ready}
                      started={player.started}
                      onPlay={player.playWithSound}
                      showPlayIcon
                    />
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setPhoneVideo(true);
                      track("welcome_modal_video");
                    }}
                    className="flex w-full items-center gap-3 rounded-2xl border border-slate-900/8 bg-white p-2 text-left"
                  >
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-slate-950 text-white">
                      <Play className="ml-0.5 h-5 w-5" fill="currentColor" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[15px] font-bold text-slate-900">
                        Watch the short video
                      </span>
                      <span className="block text-sm text-slate-500">
                        Two dentists, one missed-calls problem
                      </span>
                    </span>
                  </button>
                )}
              </div>
            )}

            <p className="mt-6 text-sm font-bold text-slate-900 max-md:hidden">
              What it takes off your desk:
            </p>
            <ul className="mt-3 space-y-2.5 max-md:hidden">
              {FIXES.map((f) => (
                <li key={f} className="flex items-start gap-3 text-[15px] leading-snug">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#FF6A55]/12 text-[#E5482F]">
                    <Check className="h-3 w-3" strokeWidth={3.5} aria-hidden />
                  </span>
                  <span className="text-slate-700">{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 max-md:mt-5">
              <Link
                href="/book-a-demo"
                onClick={() => {
                  track("welcome_modal_cta");
                  close();
                }}
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-slate-900 px-6 text-[15px] font-bold text-white transition-colors hover:bg-[#E5482F] max-md:w-full"
              >
                Book a 20-minute demo
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
              <button
                type="button"
                onClick={close}
                className="min-h-11 text-[15px] font-semibold text-slate-500 underline-offset-4 transition-colors hover:text-slate-900 hover:underline max-md:hidden"
              >
                Maybe later
              </button>
            </div>

            <p className="mt-5 border-t border-slate-900/8 pt-4 text-[13px] text-slate-500 max-md:mt-4 max-md:border-0 max-md:pt-0 max-md:text-center">
              <span className="max-md:hidden">
                Works with OpenDental · BAA signed before onboarding ·{" "}
              </span>
              Video is a dramatization with AI-generated people
            </p>
          </div>
        </div>
      )}
    </dialog>
  );
}
