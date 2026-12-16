"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, PhoneIncoming } from "lucide-react";

import { VideoPitchDialog, track } from "@/components/VideoPitchDialog";

/**
 * Welcome modal, shown once per browser session a few seconds after a visitor
 * lands on the site. The dialog shell, video and phone bottom sheet come from
 * VideoPitchDialog; this file owns when it opens and what it says.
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

export function WelcomeModal() {
  const [open, setOpen] = useState(false);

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
      setOpen(true);
      track("welcome_modal_open");
    }, OPEN_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  return (
    <VideoPitchDialog
      open={open}
      onClose={close}
      titleId="welcome-modal-title"
      descId="welcome-modal-desc"
      trackPrefix="welcome_modal"
    >
      {(phoneVideo) => (
        <>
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
            Solara is the AI front office for dental practices. It answers, books and follows up, so
            your team can focus on the patients in the chair.
          </p>

          {phoneVideo}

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
        </>
      )}
    </VideoPitchDialog>
  );
}
