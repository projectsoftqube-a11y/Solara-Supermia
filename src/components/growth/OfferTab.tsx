"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Check, Gift } from "lucide-react";

import { VideoPitchDialog, track, type PitchVideo } from "@/components/VideoPitchDialog";
import { OfferGate } from "@/components/growth/OfferGate";
import { CHRISTMAS_OFFER } from "@/content/growth-rcm";
import { growthLink } from "@/content/navigation";

/**
 * A highlighted tab on the right edge of every page that opens the Christmas
 * offer for Grow, Book & Collect: the same two-panel dialog as the welcome
 * modal, with Softqube's end-of-year video on the left and the offer plus a
 * link to the page on the right.
 * Gone after 11:59 PM ET on the last day (OfferGate), and hidden where it
 * would only get in the way: the offer page itself and the booking/legal pages.
 */

const HIDE_ON = [
  growthLink.href,
  "/book-a-demo",
  "/schedule-call",
  "/thank-you",
  "/booking-confirmed",
  "/privacy-policy",
  "/terms-conditions",
];

const PERKS = [
  "20% off your first 12 months",
  "First month free on every service",
  "Full money-back guarantee",
];

const OFFER_VIDEO: PitchVideo = {
  src: "/videos/softqube-eoy-offer.mp4",
  poster: "/images/softqube-eoy-poster.webp",
  title: "Softqube's end-of-year offer for dental practices",
};

// The tab rests tucked in with only the gift icon showing (--peek wide), then
// slides out to show the offer, holds, and slides back, on a loop. Hover or
// keyboard focus brings it out and keeps it out. Every move is a transform
// transition, so it eases from wherever it is. Hoisted <style>, de-duplicated
// by href.
const TAB_CSS = `
.offer-tab-peek {
  --peek: 66px;
  transition: transform 1100ms cubic-bezier(0.45, 0, 0.25, 1), background-color 250ms ease;
}
.offer-tab-peek[data-tucked] { transform: translateX(calc(100% - var(--peek))); }
@media (max-width: 767px) { .offer-tab-peek { --peek: 58px; } }
@media (prefers-reduced-motion: reduce) {
  .offer-tab-peek { transition: background-color 250ms ease; }
  .offer-tab-peek[data-tucked] { transform: none; }
}
`;

const TUCKED_MS = 4000; // gift icon only
const OUT_MS = 4500; // full card showing

export function OfferTab() {
  return (
    <OfferGate>
      <OfferTabInner />
    </OfferGate>
  );
}

function OfferTabInner() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const [peekOut, setPeekOut] = useState(false); // the automatic in/out loop
  const [held, setHeld] = useState(false); // hover or keyboard focus

  // In and out on a loop, starting tucked. Stops while the dialog is open.
  useEffect(() => {
    if (open) return;
    let out = false;
    let timer = window.setTimeout(function step() {
      out = !out;
      setPeekOut(out);
      timer = window.setTimeout(step, out ? OUT_MS : TUCKED_MS);
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [open]);

  const path = pathname.replace(/\/+$/, "") || "/";
  if (HIDE_ON.some((p) => path === p || path.startsWith(`${p}/`))) return null;

  return (
    <>
      <style href="offer-tab" precedence="medium">
        {TAB_CSS}
      </style>
      <div className="fixed top-1/2 right-0 z-40 -translate-y-1/2">
        <button
          type="button"
          onClick={() => {
            setOpen(true);
            track("offer_tab_open");
          }}
          onPointerEnter={() => setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
          data-tucked={peekOut || held ? undefined : ""}
          aria-haspopup="dialog"
          className="offer-tab-peek group flex items-center gap-3 rounded-l-2xl border-2 border-r-0 border-white bg-[#C9361C] py-3 pr-4 pl-3 text-left text-white shadow-[0_20px_44px_-12px_rgba(201,54,28,0.85)] hover:bg-slate-900 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#C9361C] max-[767px]:gap-2.5 max-[767px]:py-2.5 max-[767px]:pr-3 max-[767px]:pl-2.5"
        >
          <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#FFC970] text-[#3A1A00] max-[767px]:h-9 max-[767px]:w-9">
            <span
              className="absolute inset-0 rounded-full bg-[#FFC970] motion-safe:animate-ping motion-safe:opacity-50"
              aria-hidden
            />
            <Gift className="relative h-5 w-5" strokeWidth={2.5} aria-hidden />
          </span>
          <span className="flex flex-col items-start gap-1.5">
            <span className="font-display text-[17px] leading-none font-extrabold whitespace-nowrap max-[767px]:text-[15px]">
              Christmas offer
            </span>
            <span className="rounded-full bg-[#FFC970] px-2 py-1 text-[12px] leading-none font-extrabold tracking-wide whitespace-nowrap text-[#3A1A00] uppercase">
              Ends 31 Dec
            </span>
          </span>
        </button>
      </div>

      <VideoPitchDialog
        open={open}
        onClose={close}
        titleId="offer-modal-title"
        descId="offer-modal-desc"
        trackPrefix="offer_modal"
        video={OFFER_VIDEO}
        phoneVideoLabel="Our end-of-year offer in 35 seconds"
      >
        {(phoneVideo) => (
          <>
            <p className="mb-5 flex w-fit max-w-[calc(100%-3rem)] items-center gap-2.5 rounded-full bg-[#C9361C] py-1.5 pr-4 pl-3 text-[13px] font-bold text-white">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden>
                <span className="absolute inset-0 rounded-full bg-white motion-safe:animate-ping motion-safe:opacity-70" />
                <span className="relative h-2 w-2 rounded-full bg-white" />
              </span>
              <span className="max-[575px]:hidden">
                Christmas offer · valid until {CHRISTMAS_OFFER.endsLabel}
              </span>
              <span className="min-[576px]:hidden">Christmas offer · ends 31 Dec</span>
            </p>

            <p className="text-sm font-bold tracking-wide text-slate-500 uppercase">
              {growthLink.label}
            </p>
            <h2
              id="offer-modal-title"
              className="mt-2 max-w-[18ch] font-display text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-[1.08] font-bold tracking-tight text-balance max-md:max-w-none max-md:pr-10"
            >
              More patients. Every call answered.{" "}
              <span className="text-[#E5482F]">Every claim paid.</span>
            </h2>

            <p
              id="offer-modal-desc"
              className="mt-4 max-w-[46ch] text-base leading-relaxed text-pretty text-slate-600 max-md:hidden"
            >
              One team runs your marketing, a 24/7 AI receptionist powered by Solara and full dental
              billing by ConvergeFlow, with one monthly report and one invoice.
            </p>

            {phoneVideo}

            <ul className="mt-6 space-y-2.5 rounded-2xl border border-[#E5482F]/25 bg-white p-4 max-md:mt-5">
              {PERKS.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[15px] leading-snug">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#E5482F] text-white">
                    <Check className="h-3 w-3" strokeWidth={3.5} aria-hidden />
                  </span>
                  <span className="font-semibold text-slate-800">{p}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 max-md:mt-5">
              <Link
                href={growthLink.href}
                onClick={() => {
                  track("offer_modal_cta");
                  close();
                }}
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#C9361C] px-6 text-[15px] font-bold text-white shadow-[0_14px_30px_-12px_rgba(201,54,28,0.8)] transition-colors hover:bg-slate-900 max-md:w-full"
              >
                Claim the offer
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
              Offer ends {CHRISTMAS_OFFER.endsLabel}, 11:59 PM Eastern time.
            </p>
          </>
        )}
      </VideoPitchDialog>
    </>
  );
}
