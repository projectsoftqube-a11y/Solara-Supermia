"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, PhoneMissed, Volume2, VolumeX } from "lucide-react";

import { YouTubeShortFrame } from "@/components/YouTubeShortFrame";
import {
  COFFEE_TALK_VIDEO_ID,
  usePrefersReducedMotion,
  useWelcomeModalOpen,
  useYouTubeShort,
} from "@/lib/use-youtube-short";

/**
 * Missed-calls section: SEO copy on the left (each feature links to its own
 * page), the "Coffee Talk" Short on the right.
 *
 * The Short plays on its own (muted, as browsers require) once the player is
 * half in view, and pauses as soon as it scrolls out or the tab is hidden. The
 * iframe is only mounted when the section comes near the viewport, so
 * YouTube's scripts never load on first paint. With reduced motion set,
 * nothing plays until the visitor presses play.
 */
/* Each row names a feature in the words practices search for, says what it
   does for the patient, and links to that feature's own page. */
const FEATURES = [
  {
    title: "AI dental receptionist",
    body: "Answers every call 24/7 in a natural voice, so no caller hits voicemail.",
    href: "/platform/ai-dental-receptionist",
  },
  {
    title: "Appointment scheduling",
    body: "Books the right provider into OpenDental while the patient is on the line.",
    href: "/platform/dental-appointment-scheduling",
  },
  {
    title: "Appointment reminders",
    body: "Confirms and reminds by text to cut no‑shows, with no one dialing.",
    href: "/platform/dental-appointment-reminders",
  },
  {
    title: "Clinical notes",
    body: "Writes visit notes after each appointment, ready for the dentist to review.",
    href: "/platform/ai-dental-clinical-notes",
  },
  {
    title: "Recall and reactivation",
    body: "Brings overdue patients back to the chair from your own patient list.",
    href: "/platform/dental-recall-reactivation",
  },
];

export function CoffeeTalk() {
  const sectionRef = useRef<HTMLElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);

  const [mounted, setMounted] = useState(false); // iframe exists
  const [inView, setInView] = useState(false); // player at least half visible
  const reducedMotion = usePrefersReducedMotion();
  const modalOpen = useWelcomeModalOpen(); // never play behind the welcome modal
  const player = useYouTubeShort({
    mounted,
    active: inView && !modalOpen,
    autoplay: !reducedMotion,
  });

  // Mount the iframe once the section is close, so the player is warm by the
  // time it is actually on screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || mounted) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setMounted(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mounted]);

  // Track whether the player itself is mostly on screen.
  useEffect(() => {
    const el = playerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)), {
      threshold: 0.5,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="coffee-talk"
      aria-labelledby="coffee-talk-title"
      className="relative overflow-x-clip border-t border-slate-900/6 bg-white py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-300 px-4 min-[576px]:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-20">
          {/* ── Copy ── */}
          <div className="min-w-0">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#FF6A55]/20 bg-[#FF6A55]/5 px-3 py-1.5 text-xs font-bold tracking-[0.16em] text-[#FF6A55] uppercase">
              <PhoneMissed size={14} aria-hidden /> Missed calls, solved
            </span>

            <h2
              id="coffee-talk-title"
              className="mb-5 max-w-[18ch] font-display text-[clamp(2rem,1.4rem+2.4vw,3.25rem)] leading-[1.08] font-bold tracking-tight text-balance text-slate-900"
            >
              Stop losing dental patients <span className="text-slate-400">to missed calls.</span>
            </h2>

            <p className="max-w-[58ch] text-[17px] leading-relaxed font-medium text-pretty text-slate-600 md:text-lg">
              A call that goes to voicemail is often a patient who books with the next practice on
              their list. Solara is an AI front office for dental practices: it answers every call
              24/7, including after hours, at lunch and when every line is busy, then books the
              patient straight into OpenDental and handles the follow-up your team never has time
              for.
            </p>

            <ul className="mt-9 border-t border-slate-900/8">
              {FEATURES.map((f) => (
                <li key={f.href} className="border-b border-slate-900/8">
                  <Link
                    href={f.href}
                    className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 py-4"
                  >
                    <span className="text-base font-bold text-slate-900 transition-colors group-hover:text-[#FF6A55]">
                      {f.title}
                    </span>
                    <span className="col-start-1 row-start-2 text-base leading-relaxed text-slate-500">
                      {f.body}
                    </span>
                    <ArrowUpRight
                      className="col-start-2 row-span-2 row-start-1 h-5 w-5 text-slate-300 transition-colors group-hover:text-[#FF6A55]"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href="/book-a-demo"
                className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-[15px] font-bold text-white transition-colors hover:bg-[#FF6A55]"
              >
                Book a demo
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
              <Link
                href="/platform"
                className="inline-flex min-h-11 items-center text-[15px] font-bold text-slate-900 underline decoration-[#FF6A55]/40 underline-offset-4 transition-colors hover:text-[#FF6A55]"
              >
                See the full platform
              </Link>
            </div>
          </div>

          {/* ── Player ── */}
          <div className="mx-auto w-full max-w-85 lg:max-w-none">
            <div ref={playerRef} className="relative">
              {/* offset frame behind the phone: one flat graphic device, no glow */}
              <div
                aria-hidden
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-[34px] border border-[#FF6A55]/40 bg-[#FF6A55]/6"
              />

              <div className="relative overflow-hidden rounded-[32px] border border-slate-900/10 bg-slate-950 shadow-[0_24px_50px_-24px_rgba(15,23,42,0.45)]">
                <YouTubeShortFrame
                  videoId={COFFEE_TALK_VIDEO_ID}
                  title="Coffee Talk: a dentist shows a friend how Solara runs his front desk"
                  mounted={mounted}
                  attachIframe={player.attachIframe}
                  onIframeLoad={player.onIframeLoad}
                  ready={player.ready}
                  started={player.started}
                  onPlay={player.playWithSound}
                  showPlayIcon={reducedMotion}
                />
              </div>
            </div>

            {/* Browsers only autoplay muted, so offer sound up front. Always
                rendered (disabled until the player is ready) so nothing shifts. */}
            <div className="mt-8 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={player.toggleSound}
                disabled={!player.ready}
                aria-pressed={!player.muted}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-900/10 bg-white px-5 text-sm font-bold text-slate-900 transition-colors hover:border-[#FF6A55]/40 disabled:opacity-50"
              >
                {player.muted ? (
                  <>
                    <VolumeX className="h-4 w-4 text-[#FF6A55]" aria-hidden /> Tap for sound
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4 text-[#FF6A55]" aria-hidden /> Sound on
                  </>
                )}
              </button>
              <p className="text-center text-xs text-slate-500">
                Dramatization. People shown are AI-generated.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
