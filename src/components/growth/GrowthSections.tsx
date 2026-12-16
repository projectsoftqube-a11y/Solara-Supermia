import {
  ArrowRight,
  CalendarCheck,
  Check,
  CircleCheck,
  Gift,
  MapPin,
  Phone,
  Plus,
  Wallet,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { TableFrame } from "@/components/inner/ComparisonTable";
import {
  Band,
  ButtonLink,
  Container,
  Eyebrow,
  Highlighted,
  SectionHeading,
} from "@/components/inner/PageShell";
import { OfferGate } from "@/components/growth/OfferGate";
import { PlayWhenVisible } from "@/components/growth/PlayWhenVisible";
import type { Faq } from "@/content/faqs";
import {
  audiences,
  bookFeatures,
  bundle,
  callFlow,
  CHRISTMAS_OFFER,
  contact,
  discounts,
  finePrint,
  growServices,
  growthPhotos,
  judgedOn,
  leaks,
  marketingNote,
  marketingPlans,
  PILLARS,
  priceTable,
  rcmAlsoAvailable,
  rcmAssurances,
  rcmPlans,
  rcmStages,
  reasons,
  startSteps,
  receptionistNote,
  receptionistPlans,
  type Pillar,
  type PricePlan,
} from "@/content/growth-rcm";

/*
 * Editorial layout: no card boxes. Sections are built from hairline rules,
 * large numerals and type scale; colour is used only as an accent on text.
 */

/* ── Pillar accents: Grow teal, Book coral, Collect amber ─────────────── */

const PILLAR_STYLE: Record<Pillar, { text: string; onNight: string; rule: string }> = {
  grow: { text: "text-[#0B6B62]", onNight: "text-[#5EEAD4]", rule: "border-[#16C4B3]" },
  book: { text: "text-[#B23520]", onNight: "text-[#FF9B8A]", rule: "border-[#FF6A55]" },
  collect: { text: "text-[#8A5300]", onNight: "text-[#FFC970]", rule: "border-[#FFB23E]" },
};

const pad = (i: number) => String(i + 1).padStart(2, "0");

/** Small uppercase label used inside sections. */
function Kicker({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[13px] font-bold tracking-[0.18em] uppercase ${className}`}>{children}</p>
  );
}

/** Large outline-free numeral for numbered rows. */
function Numeral({ i, className = "" }: { i: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`font-display leading-none font-extrabold tracking-tight tabular-nums ${className}`}
    >
      {pad(i)}
    </span>
  );
}

/* ── Continuous motion (timelines, stage fills, pulses) ────────────────
   Transform/opacity only, paused off screen by PlayWhenVisible, static for
   reduced motion. A hoisted <style>, de-duplicated by href, ships with the
   sections that use it. */
const GROWTH_MOTION_CSS = `
@media (prefers-reduced-motion: no-preference) {
  .gs-runner { animation: gs-run-y 6s linear infinite; }
  .gs-on { animation: gs-node 6s ease-out infinite; }
  .gs-ping { animation: gs-ping 6s ease-out infinite; }
  .gs-fill { transform-origin: left; animation: gs-fill 6s cubic-bezier(0.6, 0, 0.2, 1) infinite; }
  .gs-dot { animation: gs-dot 6s ease-out infinite; }
  @media (min-width: 1280px) { .gs-runner { animation-name: gs-run-x; } }
}
.gs-pausable:not([data-play]) * { animation-play-state: paused !important; }
@keyframes gs-run-x { from { transform: translateX(-100%); } to { transform: translateX(100%); } }
@keyframes gs-run-y { from { transform: translateY(-100%); } to { transform: translateY(100%); } }
@keyframes gs-node {
  0% { opacity: 0; transform: scale(0.6); }
  6%, 30% { opacity: 1; transform: scale(1); }
  42%, 100% { opacity: 0; transform: scale(1); }
}
@keyframes gs-ping {
  0% { opacity: 0.7; transform: scale(1); }
  18%, 100% { opacity: 0; transform: scale(1.9); }
}
@keyframes gs-fill {
  0% { opacity: 1; transform: scaleX(0); }
  12%, 55% { opacity: 1; transform: scaleX(1); }
  62%, 100% { opacity: 0; transform: scaleX(1); }
}
@keyframes gs-dot {
  0% { opacity: 0.7; transform: scale(1); }
  25%, 100% { opacity: 0; transform: scale(2.8); }
}
`;

function MotionStyles() {
  return (
    <style href="growth-motion" precedence="medium">
      {GROWTH_MOTION_CSS}
    </style>
  );
}

/** Shared node for timelines: a dark numbered dot that lights up coral in turn. */
function TimelineNode({
  i,
  label,
  ring,
  size = "h-14 w-14 text-[18px]",
}: {
  i: number;
  label: string;
  ring: string;
  size?: string;
}) {
  const delay = { animationDelay: `${i * 0.75}s` };
  return (
    <span
      className={`relative grid shrink-0 place-items-center rounded-full bg-[#0A1A1F] font-display font-extrabold text-white tabular-nums ${size} ${ring}`}
    >
      <span
        aria-hidden="true"
        style={delay}
        className="gs-ping absolute inset-0 rounded-full border-2 border-[#FF6A55] opacity-0"
      />
      <span
        aria-hidden="true"
        style={delay}
        className="gs-on absolute inset-0 rounded-full bg-[#FF6A55] opacity-0"
      />
      <span className="relative">{label}</span>
    </span>
  );
}

/** A rail with a light running along it: vertical below 1280px, horizontal above. */
function TimelineRail({ track, offset }: { track: string; offset: string }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute w-[2px] -translate-x-1/2 overflow-hidden xl:right-0 xl:bottom-auto xl:left-0 xl:h-[2px] xl:w-auto xl:translate-x-0 xl:-translate-y-1/2 ${track} ${offset}`}
    >
      <div className="gs-runner absolute inset-0">
        <span className="absolute bottom-0 left-0 h-32 w-full bg-[#FF6A55] xl:top-0 xl:right-0 xl:bottom-auto xl:left-auto xl:h-full xl:w-48" />
      </div>
    </div>
  );
}

/* ── Christmas offer strip + the three leaks ─────────────────────────── */

export function OfferStrip({ tone = "cream" }: { tone?: "cream" | "night" }) {
  const night = tone === "night";
  return (
    <OfferGate>
      <div
        className={`reveal grid gap-4 border-y py-6 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center md:gap-10 ${
          night ? "border-white/15" : "border-[#C13A22]/25"
        }`}
      >
        <Kicker
          className={`flex items-center gap-2 ${night ? "text-[#FFB23E]" : "text-[#C13A22]"}`}
        >
          <Gift className="h-4 w-4" aria-hidden="true" />
          Christmas offer
        </Kicker>
        <p className={`text-[17px] leading-relaxed ${night ? "text-slate-300" : "text-slate-700"}`}>
          <strong className={`font-display font-bold ${night ? "text-white" : "text-slate-900"}`}>
            {CHRISTMAS_OFFER.detail}
          </strong>{" "}
          Sign up by {CHRISTMAS_OFFER.endsLabel}.
        </p>
        <Link
          href="/schedule-call"
          className={`group inline-flex min-h-11 items-center gap-2 text-[16px] font-bold underline decoration-2 underline-offset-[6px] ${
            night
              ? "text-white decoration-[#FFB23E]/60 hover:decoration-[#FFB23E]"
              : "text-[#B23520] decoration-[#FF6A55]/40 hover:decoration-[#B23520]"
          }`}
        >
          Claim the offer
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </OfferGate>
  );
}

export function ChallengeSection() {
  return (
    <Band tone="cream" size="flush" aria-labelledby="challenge">
      <Container>
        <OfferStrip />

        <div className="mt-20 grid gap-8 sm:mt-28 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="The challenge"
              id="challenge"
              title="Your practice leaks patients and revenue in three places."
              highlight="in three places."
            />
          </div>
          <p className="text-lg leading-relaxed text-slate-600 sm:text-xl lg:col-span-5">
            Most practices buy marketing from one vendor, phones from another and billing from a
            third. Nobody owns the gaps between them, and that is where patients and revenue are
            lost.
          </p>
        </div>

        <ol className="mt-16 grid border-t-2 border-slate-900 lg:grid-cols-3">
          {leaks.map((leak, i) => {
            const style = PILLAR_STYLE[leak.pillar];
            const pillar = PILLARS[leak.pillar];
            return (
              <li
                key={leak.stage}
                className="reveal flex flex-col border-b border-slate-900/10 py-10 lg:border-b-0 lg:px-10 lg:first:pl-0 lg:last:pr-0 lg:[&+&]:border-l"
              >
                <Numeral i={i} className={`text-[64px] sm:text-[80px] ${style.text}`} />
                <h3 className="mt-6 font-display text-[24px] font-bold text-slate-900">
                  {leak.stage}
                </h3>
                <p className="mt-3 flex-1 text-[17px] leading-relaxed text-slate-600">
                  {leak.problem}
                </p>
                <p className="mt-8 text-[15px] text-slate-500">
                  Closed by{" "}
                  <strong className={`font-bold ${style.text}`}>
                    {pillar.name} · {pillar.service}
                  </strong>
                </p>
              </li>
            );
          })}
        </ol>
      </Container>
    </Band>
  );
}

/* ── The Softqube difference (night) ──────────────────────────────────── */

export function DifferenceSection() {
  return (
    <Band tone="night" aria-labelledby="difference">
      <MotionStyles />
      <Container>
        <SectionHeading
          eyebrow="The Softqube difference"
          id="difference"
          tone="night"
          title="One accountable team runs all three, on one set of numbers."
          highlight="one set of numbers."
        />

        {/* Three columns, ruled like a ledger: pillar, outcome, what it is judged on. */}
        <PlayWhenVisible className="mt-16">
          <ol className="grid border-t border-white/20 lg:grid-cols-3">
            {judgedOn.map((item) => {
              const style = PILLAR_STYLE[item.pillar];
              const pillar = PILLARS[item.pillar];
              return (
                <li
                  key={item.pillar}
                  className="reveal border-b border-white/10 py-10 lg:border-b-0 lg:px-8 lg:first:pl-0 lg:last:pr-0 lg:[&+&]:border-l"
                >
                  <h3 className="font-display text-[48px] leading-none font-extrabold tracking-tight sm:text-[64px] lg:text-[56px] xl:text-[64px]">
                    {pillar.name}
                  </h3>
                  <p
                    className={`mt-3 flex items-center gap-3 text-[18px] font-semibold ${style.onNight}`}
                  >
                    <span aria-hidden="true" className="relative inline-flex h-2.5 w-2.5 shrink-0">
                      <span
                        style={{ animationDelay: `${judgedOn.indexOf(item) * 2}s` }}
                        className="gs-dot absolute inset-0 rounded-full bg-current"
                      />
                      <span className="relative h-2.5 w-2.5 rounded-full bg-current" />
                    </span>
                    {pillar.outcome}
                  </p>
                  <Kicker className="mt-10 text-slate-400">{item.team}</Kicker>
                  <p className="mt-2 font-display text-[22px] leading-snug font-bold text-white">
                    {item.metric}
                  </p>
                </li>
              );
            })}
          </ol>
        </PlayWhenVisible>

        <p className="mt-4 border-t border-white/10 pt-8 text-[17px] font-semibold text-slate-300">
          {["One team", "One monthly report", "One invoice", "Connected to Open Dental"].map(
            (label, i) => (
              <span key={label} className="inline-block">
                {i > 0 && (
                  <span aria-hidden="true" className="mx-3 text-[#FFB23E]">
                    ·
                  </span>
                )}
                {label}
              </span>
            ),
          )}
        </p>

        <div className="mt-24 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <h3 className="font-display text-[30px] leading-tight font-bold sm:text-[40px] lg:col-span-4">
            Built for both
          </h3>
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8">
            {audiences.map((a) => (
              <div key={a.title} className="reveal border-t border-white/20 pt-6">
                <h4 className="font-display text-[22px] font-bold">{a.title}</h4>
                <p className="mt-3 text-[17px] leading-relaxed text-slate-300">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Band>
  );
}

/* ── Grow ─────────────────────────────────────────────────────────────── */

export function GrowSection() {
  return (
    <Band tone="white" aria-labelledby="grow">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16 xl:gap-24">
          <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
            <SectionHeading
              eyebrow="Grow · End-to-end digital marketing"
              id="grow"
              title="Be the practice patients find, trust and book."
              highlight="trust and book."
              intro="Patients choose a dentist long before they call. We manage every step of that search, from your website to Google, AI answers, ads and social."
            />
            <figure className="relative mt-10">
              <Image
                src={growthPhotos.grow.src}
                alt={growthPhotos.grow.alt}
                width={1400}
                height={933}
                sizes="(min-width: 1668px) 600px, (min-width: 1024px) 38vw, 100vw"
                className="aspect-[4/3] h-auto w-full rounded-[28px] object-cover object-[60%_center]"
              />
              <figcaption className="mt-4 border-l-2 border-[#16C4B3] pl-4 text-[15px] leading-snug text-slate-600">
                Found on Google, in AI answers and on social, then booked in one tap.
              </figcaption>
            </figure>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <ol className="border-t-2 border-slate-900">
              {growServices.map((s, i) => (
                <li
                  key={s.title}
                  className="reveal group grid grid-cols-[3.5rem_minmax(0,1fr)] gap-4 border-b border-slate-900/10 py-8 sm:grid-cols-[5rem_minmax(0,1fr)]"
                >
                  <Numeral
                    i={i}
                    className="pt-1 text-[22px] text-[#0B6B62] transition-colors duration-300 group-hover:text-[#B23520] sm:text-[28px]"
                  />
                  <div>
                    <h3 className="font-display text-[22px] leading-snug font-bold text-slate-900 transition-colors duration-300 group-hover:text-[#B23520] sm:text-[24px]">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-[17px] leading-relaxed text-slate-600">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <ReportPanel />
          </div>
        </div>
      </Container>
    </Band>
  );
}

/** "One monthly report": copy beside a decorative report layout with no figures. */
function ReportPanel() {
  const tiles = [
    { icon: CalendarCheck, label: "Bookings" },
    { icon: Phone, label: "Calls from Google" },
    { icon: MapPin, label: "Map pack rankings" },
    { icon: Wallet, label: "Cost per booking" },
  ];
  return (
    <div className="reveal mt-16 grid gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] xl:items-center">
      <div>
        <Kicker className="text-[#0B6B62]">Grow · Reporting</Kicker>
        <h3 className="mt-3 font-display text-[30px] leading-tight font-bold text-slate-900">
          One monthly report
        </h3>
        <p className="mt-3 text-[17px] leading-relaxed text-slate-600">
          Rankings, AI visibility, calls, bookings and cost per booked appointment, all in one
          place.
        </p>
        <p className="mt-5 border-l-2 border-[#FF6A55] pl-4 text-[16px] leading-relaxed text-slate-700">
          Every enquiry your marketing creates is answered by the AI Receptionist, so no lead waits
          for a call back.
        </p>
      </div>

      <figure aria-hidden="true" className="rounded-3xl bg-[#FFF9F2] p-4 text-slate-900 sm:p-5">
        <span className="font-display text-[15px] font-bold">Monthly growth report</span>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-2">
          {tiles.map(({ icon: Icon, label }) => (
            <div key={label} className="rounded-xl bg-white p-2.5">
              <Icon className="h-4 w-4 text-[#0B7F74]" />
              <span className="mt-1.5 block text-[12px] leading-tight text-slate-500">{label}</span>
              <span className="mt-1 block text-[13px] font-bold">Your data</span>
            </div>
          ))}
        </div>
        <div className="mt-2 rounded-xl bg-white p-3">
          <div className="flex items-center justify-between text-[12px] text-slate-500">
            <span>Bookings by channel</span>
            <span className="flex gap-3">
              <span className="text-[#0B7F74]">— Search &amp; AI</span>
              <span className="text-[#C13A22]">- - Ads</span>
            </span>
          </div>
          <svg viewBox="0 0 300 70" className="mt-2 h-16 w-full" preserveAspectRatio="none">
            <path
              d="M0 58 C 60 54, 90 46, 140 38 S 240 18, 300 12 L300 70 L0 70 Z"
              fill="#16C4B3"
              fillOpacity="0.14"
            />
            <path
              d="M0 58 C 60 54, 90 46, 140 38 S 240 18, 300 12"
              fill="none"
              stroke="#0B7F74"
              strokeWidth="2"
            />
            <path
              d="M0 64 C 70 62, 130 56, 190 50 S 270 42, 300 40"
              fill="none"
              stroke="#C13A22"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
          </svg>
        </div>
      </figure>
    </div>
  );
}

/* ── Book ─────────────────────────────────────────────────────────────── */

/** A practice's mobile booking screen, drawn in CSS (decorative). */
function PhoneMock() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[300px]">
      <div className="relative rounded-[44px] bg-[#0A1A1F] p-3">
        <div className="overflow-hidden rounded-[34px] bg-white">
          <div className="flex items-center justify-between bg-[#0A1A1F] px-5 pt-3 pb-4 text-white">
            <span className="text-[12px] font-semibold">9:41</span>
            <span className="h-5 w-20 rounded-full bg-black" />
            <span className="text-[12px] font-semibold">•••</span>
          </div>
          <div className="bg-[#0A1A1F] px-5 pb-5 text-white">
            <p className="font-display text-[17px] font-bold">Your Practice</p>
            <p className="text-[12px] text-slate-400">Family &amp; cosmetic dentistry</p>
          </div>
          <div className="grid h-28 place-items-center bg-[#FFF1EC]">
            <svg viewBox="0 0 48 48" className="h-12 w-12 text-[#C13A22]" fill="none">
              <path
                d="M16 8c-5 0-9 4-8 11 1 6 3 9 4 15 1 5 2 8 4 8s3-4 4-8c.6-2.5 1.6-4 4-4s3.4 1.5 4 4c1 4 2 8 4 8s3-3 4-8c1-6 3-9 4-15 1-7-3-11-8-11-4 0-5 2-8 2s-4-2-8-2Z"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="space-y-3 p-5">
            <span className="block rounded-xl bg-[#C13A22] py-3 text-center text-[13px] font-bold text-white">
              Book online
            </span>
            <span className="grid grid-cols-3 gap-2 text-center text-[12px] font-semibold">
              <span className="rounded-lg bg-slate-100 py-2 text-slate-600">Mon 9:00</span>
              <span className="rounded-lg bg-[#16C4B3] py-2 text-[#04201D]">Tue 11:30</span>
              <span className="rounded-lg bg-slate-100 py-2 text-slate-600">Wed 4:15</span>
            </span>
            <span className="block rounded-xl border-2 border-[#0A1A1F] py-2.5 text-center text-[13px] font-bold text-[#0A1A1F]">
              Call the practice
            </span>
            <span className="flex items-center justify-between pt-1 text-[12px] text-slate-500">
              <span>Insurance accepted</span>
              <span>Fees</span>
            </span>
          </div>
        </div>
      </div>
      <span className="float-chip absolute top-1/3 left-0 inline-flex items-center gap-2 rounded-full bg-white px-4 py-3 text-[13px] font-bold whitespace-nowrap text-slate-900 ring-1 ring-slate-900/10 sm:-left-12">
        <CircleCheck className="h-4 w-4 text-[#0B7F74]" />
        Booked in Open Dental
      </span>
    </div>
  );
}

export function BookSection() {
  return (
    <Band tone="cream" aria-labelledby="book">
      <MotionStyles />
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-7">
            <SectionHeading
              eyebrow="Book · AI Receptionist · powered by Solara"
              id="book"
              title="Every call answered. Every open slot filled."
              highlight="Every open slot filled."
              intro="Your AI Receptionist answers calls and messages 24/7, books straight into Open Dental and follows up with patients, so your front desk can focus on the people in the office."
            />
            <p className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <span className="text-[16px] font-bold text-slate-900">
                <span className="mr-2 text-[#B23520]" aria-hidden="true">
                  ●
                </span>
                Live in under 48 hours
              </span>
              <Link
                href="/platform/ai-dental-receptionist"
                className="inline-flex min-h-11 items-center gap-1.5 text-[16px] font-bold text-[#B23520] underline decoration-[#FF6A55]/40 underline-offset-4 hover:decoration-[#B23520]"
              >
                How the AI dental receptionist works
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </p>
          </div>
          <div className="lg:col-span-5">
            <PhoneMock />
          </div>
        </div>

        {/* Features: a ruled index, four across, no boxes. */}
        <ol className="mt-20 grid gap-x-10 sm:grid-cols-2 xl:grid-cols-4">
          {bookFeatures.map((f, i) => (
            <li key={f.title} className="reveal group border-t border-slate-900/15 py-8">
              <Numeral
                i={i}
                className="text-[15px] text-[#B23520] transition-colors duration-300 group-hover:text-slate-900"
              />
              <h3 className="mt-3 font-display text-[20px] leading-snug font-bold text-slate-900 transition-colors duration-300 group-hover:text-[#B23520]">
                {f.title}
              </h3>
              <p className="mt-2 text-[16px] leading-relaxed text-slate-600">{f.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16">
          <h3 className="font-display text-[26px] font-bold text-slate-900 sm:text-[30px]">
            How a call flows
          </h3>
          <PlayWhenVisible className="relative mt-10">
            <TimelineRail track="bg-slate-900/15" offset="top-5 bottom-5 left-5 xl:top-5" />
            <ol className="relative grid gap-8 xl:grid-cols-4 xl:gap-10">
              {callFlow.map((step, i) => (
                <li
                  key={step}
                  className="reveal relative grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-5 xl:block"
                >
                  <TimelineNode
                    i={i}
                    label={String(i + 1)}
                    ring="ring-8 ring-[#FFF9F2]"
                    size="h-10 w-10 text-[16px]"
                  />
                  <p className="pt-2 text-[17px] leading-snug font-semibold text-slate-800 xl:mt-6 xl:pt-0">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </PlayWhenVisible>
        </div>
      </Container>
    </Band>
  );
}

/* ── Collect ──────────────────────────────────────────────────────────── */

export function CollectSection() {
  return (
    <Band tone="white" aria-labelledby="collect">
      <MotionStyles />
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-6">
            <SectionHeading
              eyebrow="Collect · Revenue cycle management · by ConvergeFlow"
              id="collect"
              title="Stop leaving money in unpaid claims."
              highlight="unpaid claims."
              intro="We manage dental insurance from the eligibility check to the final payment, and write every result back to Open Dental."
            />
            <ul className="mt-9 border-t border-slate-900/10">
              {rcmAssurances.map((a) => (
                <li
                  key={a}
                  className="flex items-center gap-3 border-b border-slate-900/10 py-3.5 text-[17px] font-semibold text-slate-800"
                >
                  <Check
                    className="h-5 w-5 shrink-0 text-[#D9761A]"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 lg:col-span-6">
            <Image
              src={growthPhotos.collect.src}
              alt={growthPhotos.collect.alt}
              width={1400}
              height={935}
              sizes="(min-width: 1668px) 740px, (min-width: 1024px) 46vw, 100vw"
              className="aspect-[4/3] h-auto w-full rounded-[28px] object-cover object-[40%_center]"
            />
          </div>
        </div>

        <PlayWhenVisible className="mt-20">
          <ol className="grid gap-x-10 sm:grid-cols-2 xl:grid-cols-4">
            {rcmStages.map((stage, i) => (
              <li
                key={stage.title}
                className="reveal relative border-t-2 border-[#FFB23E]/30 pt-6 pb-10"
              >
                <span
                  aria-hidden="true"
                  style={{ animationDelay: `${i * 0.8}s` }}
                  className="gs-fill absolute -top-[2px] right-0 left-0 h-[2px] bg-[#FFB23E]"
                />
                <Numeral i={i} className="text-[48px] text-slate-900" />
                <h3 className="mt-4 font-display text-[21px] font-bold text-slate-900">
                  {stage.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {stage.items.map((item) => (
                    <li key={item} className="text-[16px] leading-relaxed text-slate-600">
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </PlayWhenVisible>

        <p className="flex items-start gap-3 border-t border-slate-900/10 pt-6 text-[16px] leading-relaxed text-slate-700">
          <Plus className="mt-1 h-4 w-4 shrink-0 text-[#C13A22]" aria-hidden="true" />
          <span>
            <strong className="font-bold text-slate-900">Also available:</strong> {rcmAlsoAvailable}
          </span>
        </p>
      </Container>
    </Band>
  );
}

/* ── Pricing ──────────────────────────────────────────────────────────── */

function PlanColumn({ plan }: { plan: PricePlan }) {
  return (
    <article
      className={`flex flex-col px-6 py-8 odd:bg-white even:bg-[#FBEEE0] sm:px-8 sm:py-10 ${
        plan.featured
          ? "relative before:absolute before:top-0 before:left-6 before:h-1 before:w-14 before:bg-[#C13A22] sm:before:left-8"
          : ""
      }`}
    >
      <h4 className="font-display text-[24px] font-bold text-slate-900">{plan.name}</h4>
      <p className="mt-1 text-[15px] text-slate-500">{plan.tagline}</p>
      <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
        {plan.from && <span className="text-[16px] text-slate-500">From</span>}
        <span className="font-display text-[48px] leading-none font-extrabold tracking-tight text-slate-900 tabular-nums">
          {plan.price}
        </span>
        <span className="text-[16px] text-slate-500">{plan.unit}</span>
      </p>
      {plan.offer && (
        <OfferGate>
          <p className="mt-3 flex items-center gap-1.5 text-[15px] font-bold text-[#B23520]">
            <Gift className="h-4 w-4" aria-hidden="true" />
            Christmas {plan.offer}
          </p>
        </OfferGate>
      )}
      {plan.features.length > 0 && (
        <div className="mt-6">
          {plan.inherit && (
            <p className="text-[14px] font-semibold text-slate-500">{plan.inherit}</p>
          )}
          <ul className="mt-3 space-y-2.5">
            {plan.features.map((f) => (
              <li key={f} className="flex gap-2.5 text-[16px] leading-snug text-slate-700">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0B7F74]"
                  strokeWidth={3}
                  aria-hidden="true"
                />
                {f}
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

function PlanGroup({
  pillar,
  title,
  badge,
  plans,
  note,
}: {
  pillar: Pillar;
  title: string;
  badge: string;
  plans: PricePlan[];
  note?: string;
}) {
  const style = PILLAR_STYLE[pillar];
  return (
    <div className="mt-20 grid gap-6 border-t-2 border-slate-900 pt-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-3">
        <Kicker className={style.text}>{badge}</Kicker>
        <h3 className="mt-3 font-display text-[28px] leading-tight font-bold text-slate-900 sm:text-[32px] lg:text-[26px] xl:text-[30px]">
          {title}
        </h3>
        {note && <p className="mt-4 text-[15px] leading-relaxed text-slate-600">{note}</p>}
      </div>
      <div
        className={`grid lg:col-span-9 ${plans.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}
      >
        {plans.map((plan) => (
          <PlanColumn key={plan.name} plan={plan} />
        ))}
      </div>
    </div>
  );
}

function PriceTable({ withOffer }: { withOffer: boolean }) {
  return (
    <TableFrame>
      <table className="w-full min-w-[560px] border-collapse text-left text-[16px]">
        <caption className="sr-only">
          Softqube dental marketing, AI receptionist and RCM prices
          {withOffer ? " with the Christmas offer" : ""}
        </caption>
        <thead>
          <tr className="bg-[#0A1A1F] text-white">
            <th scope="col" className="px-6 py-5 text-[14px] font-semibold">
              Plan
            </th>
            <th scope="col" className="px-6 py-5 text-[14px] font-semibold">
              Price
            </th>
            {withOffer && (
              <th scope="col" className="bg-[#B8321D] px-6 py-5 text-[14px] font-semibold">
                Christmas offer
              </th>
            )}
          </tr>
        </thead>
        {priceTable.map((group) => (
          <tbody key={group.group}>
            <tr className="bg-[#FFF9F2]">
              <th
                scope="colgroup"
                colSpan={withOffer ? 3 : 2}
                className="px-6 py-3 text-[13px] font-bold tracking-[0.14em] text-slate-600 uppercase"
              >
                {group.group}
              </th>
            </tr>
            {group.rows.map((row) => (
              <tr key={row.plan} className="border-t border-slate-100">
                <th scope="row" className="px-6 py-4 font-semibold text-slate-900">
                  {row.plan}
                </th>
                <td className="px-6 py-4 text-slate-700">{row.price}</td>
                {withOffer && <td className="px-6 py-4 font-bold text-[#B23520]">{row.offer}</td>}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </TableFrame>
  );
}

export function PricingSection() {
  return (
    <Band tone="cream" aria-labelledby="pricing-title" id="pricing" className="scroll-mt-20">
      <Container>
        <SectionHeading
          eyebrow="Pricing"
          id="pricing-title"
          title="Simple pricing. Start with one service or take all three."
          highlight="take all three."
        />

        <div className="mt-10">
          <OfferStrip />
        </div>

        <PlanGroup
          pillar="grow"
          title="Digital marketing"
          badge="Grow"
          plans={marketingPlans}
          note={marketingNote}
        />
        <PlanGroup
          pillar="book"
          title="AI Receptionist"
          badge="Book · powered by Solara Dental AI"
          plans={receptionistPlans}
          note={receptionistNote}
        />
        <PlanGroup
          pillar="collect"
          title="Full dental RCM"
          badge="Collect · by ConvergeFlow"
          plans={rcmPlans}
        />

        {/* The bundle: the one dominant figure in the section. */}
        <div className="reveal mt-24 grid gap-10 border-y-2 border-slate-900 py-12 lg:grid-cols-12 lg:items-end lg:gap-16 lg:py-16">
          <div className="lg:col-span-7">
            <Kicker className="text-[#B23520]">{bundle.name}</Kicker>
            <h3 className="mt-4 font-display text-[34px] leading-[1.05] font-extrabold tracking-tight text-balance text-slate-900 sm:text-[48px]">
              {bundle.title}
            </h3>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-slate-600">
              {bundle.body}
            </p>
            <p className="mt-5 text-[16px] text-slate-700">
              <strong className="font-bold text-slate-900">Includes:</strong>{" "}
              {bundle.includes.join(" · ")}
            </p>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="font-display leading-none font-extrabold tracking-tight text-slate-900 tabular-nums">
              <span className="text-[72px] sm:text-[104px]">{bundle.price}</span>
              <span className="text-[22px] text-slate-500">/mo</span>
            </p>
            <p className="mt-3 font-display text-[24px] font-bold text-[#0B6B62]">{bundle.rcm}</p>
            <p className="mt-3 text-[15px] text-slate-600">
              20% off the <s>{bundle.listPrice}</s> list price. Free first month and the money-back
              guarantee.
            </p>
          </div>
        </div>

        <ul className="grid sm:grid-cols-2 sm:gap-10">
          {discounts.map((d) => (
            <li
              key={d.label}
              className="border-b border-slate-900/10 py-6 text-[17px] leading-relaxed text-slate-700"
            >
              <strong className="font-bold text-slate-900">{d.label}:</strong> {d.body}
            </li>
          ))}
        </ul>

        <h3 className="mt-24 font-display text-[28px] font-bold text-slate-900 sm:text-[32px]">
          Pricing at a glance
        </h3>
        <div className="mt-7">
          <OfferGate fallback={<PriceTable withOffer={false} />}>
            <PriceTable withOffer />
          </OfferGate>
        </div>
        <p className="mt-8 max-w-[75ch] text-[15px] leading-relaxed text-slate-600">
          <strong className="font-semibold text-slate-800">Fine print:</strong> {finePrint}
        </p>
      </Container>
    </Band>
  );
}

/* ── Why Softqube ─────────────────────────────────────────────────────── */

export function WhySection() {
  return (
    <Band tone="white" aria-labelledby="why">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>Why Softqube</Eyebrow>
            <h2
              id="why"
              className="mt-6 font-display text-[40px] leading-[1.04] font-extrabold tracking-[-0.025em] text-balance text-slate-900 sm:text-[56px] lg:text-[72px]"
            >
              One partner. <span className="block text-[#C13A22]">No gaps between vendors.</span>
            </h2>
          </div>
          <ol className="grid gap-x-12 sm:grid-cols-2 lg:col-span-7">
            {reasons.map((r, i) => (
              <li key={r.title} className="reveal border-t border-slate-900/15 py-8">
                <Numeral i={i} className="text-[15px] text-[#B23520]" />
                <h3 className="mt-3 font-display text-[22px] font-bold text-slate-900">
                  {r.title}
                </h3>
                <p className="mt-2 text-[17px] leading-relaxed text-slate-600">{r.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Band>
  );
}

/* ── Getting started: a timeline with a light running along the rail ── */

export function GrowthSteps() {
  return (
    <Band tone="night" aria-labelledby="start">
      <MotionStyles />
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-8">
            <SectionHeading
              eyebrow="How it works"
              id="start"
              tone="night"
              title="How do you get started with Softqube?"
              highlight="with Softqube?"
            />
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <ButtonLink href="/schedule-call">Book a free practice audit</ButtonLink>
          </div>
        </div>

        <PlayWhenVisible className="relative mt-20">
          {/* Rail: vertical on phones and tablets, horizontal from 1280px. */}
          <div
            aria-hidden="true"
            className="absolute top-7 bottom-7 left-7 w-[2px] -translate-x-1/2 overflow-hidden bg-white/15 xl:right-0 xl:bottom-auto xl:left-0 xl:h-[2px] xl:w-auto xl:translate-x-0 xl:-translate-y-1/2"
          >
            <div className="gs-runner absolute inset-0">
              <span className="absolute bottom-0 left-0 h-32 w-full bg-[#FF6A55] xl:top-0 xl:right-0 xl:bottom-auto xl:left-auto xl:h-full xl:w-48" />
            </div>
          </div>

          <ol className="relative grid gap-12 xl:grid-cols-4 xl:gap-10">
            {startSteps.map((step, i) => {
              const delay = { animationDelay: `${i * 0.75}s` };
              return (
                <li
                  key={step.title}
                  className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-start gap-6 xl:block"
                >
                  <span className="relative grid h-14 w-14 place-items-center rounded-full border border-white/20 bg-[#0A1A1F] font-display text-[18px] font-extrabold text-white tabular-nums">
                    <span
                      aria-hidden="true"
                      style={delay}
                      className="gs-ping absolute inset-0 rounded-full border-2 border-[#FF6A55] opacity-0"
                    />
                    <span
                      aria-hidden="true"
                      style={delay}
                      className="gs-on absolute inset-0 rounded-full bg-[#FF6A55] opacity-0"
                    />
                    <span className="relative">{pad(i)}</span>
                  </span>
                  <div className="pt-2 xl:mt-8 xl:pt-0">
                    <h3 className="font-display text-[24px] leading-tight font-bold text-white sm:text-[28px]">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-[34ch] text-[17px] leading-relaxed text-slate-300">
                      {step.body}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </PlayWhenVisible>
      </Container>
    </Band>
  );
}

/* ── FAQ: ruled disclosures ───────────────────────────────────────────── */

export function GrowthFaq({ faqs, title }: { faqs: Faq[]; title: string }) {
  return (
    <Band tone="sand" aria-labelledby="faq">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 xl:gap-24">
          <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
            <SectionHeading eyebrow="FAQ" title={title} id="faq" />
            <p className="mt-8 max-w-sm border-l-2 border-[#FF6A55] pl-5 text-[17px] leading-relaxed text-slate-700">
              Still have a question? Call {contact.name} on{" "}
              <a
                href={contact.phoneHref}
                className="font-bold whitespace-nowrap text-[#B23520] underline decoration-[#FF6A55]/40 underline-offset-4 hover:decoration-[#B23520]"
              >
                {contact.phoneDisplay}
              </a>
              .
            </p>
          </div>

          {/* One question open at a time: native exclusive <details> (shared name). */}
          <div className="min-w-0 border-t-2 border-slate-900 lg:col-span-7">
            {faqs.map((faq, i) => (
              <details
                key={faq.id}
                id={faq.id}
                name="growth-faq"
                open={i === 0}
                className="group scroll-mt-32 border-b border-slate-900/15"
              >
                <summary className="grid cursor-pointer list-none grid-cols-[2.5rem_minmax(0,1fr)_auto] items-start gap-x-3 rounded-sm py-6 outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C13A22] sm:grid-cols-[3.5rem_minmax(0,1fr)_auto] [&::-webkit-details-marker]:hidden">
                  <span className="pt-1 font-display text-[15px] font-extrabold text-[#C13A22] tabular-nums">
                    {pad(i)}
                  </span>
                  <h3 className="font-display text-[19px] leading-snug font-bold text-slate-900 transition-colors group-open:text-[#B23520] group-hover:text-[#B23520] sm:text-[21px]">
                    {faq.question}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="ml-3 grid h-9 w-9 place-items-center rounded-full border border-slate-900/20 text-slate-900 transition-colors group-open:border-[#C13A22] group-open:bg-[#C13A22] group-open:text-white"
                  >
                    <Plus className="h-4 w-4 transition-transform duration-300 group-open:rotate-45" />
                  </span>
                </summary>
                <p className="max-w-[64ch] pb-8 pl-[calc(2.5rem+0.75rem)] text-[17px] leading-relaxed text-slate-600 sm:pl-[calc(3.5rem+0.75rem)]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </Band>
  );
}

/* ── Let's talk ───────────────────────────────────────────────────────── */

export function ContactSection() {
  const linkClass =
    "flex min-h-12 items-center justify-between gap-4 py-4 text-[17px] font-semibold text-white transition-colors hover:text-[#FFB23E]";
  return (
    <Band tone="night" size="lg" aria-labelledby="talk">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-7">
            <Eyebrow tone="night">Let&rsquo;s talk</Eyebrow>
            <h2
              id="talk"
              className="mt-7 font-display text-[38px] leading-[1.05] font-extrabold tracking-[-0.03em] text-balance sm:text-6xl xl:text-[68px]"
            >
              <Highlighted
                text="Tell us which appointments you want more of and where billing slows your team down."
                phrase="slows your team down."
              />
            </h2>

            <OfferGate>
              <p className="mt-9 flex max-w-2xl gap-3 border-l-2 border-[#FFB23E] pl-5 text-[17px] leading-relaxed text-slate-300">
                <Gift className="mt-1 h-5 w-5 shrink-0 text-[#FFB23E]" aria-hidden="true" />
                <span>
                  <strong className="text-white">Christmas offer:</strong> book your free practice
                  audit by {CHRISTMAS_OFFER.endsLabel} to lock in 20% off, your first month free and
                  our full money-back guarantee.
                </span>
              </p>
            </OfferGate>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <ButtonLink href="/schedule-call">Book your free practice audit</ButtonLink>
              <ButtonLink href="#pricing" variant="ghost">
                Compare plans
              </ButtonLink>
            </div>
          </div>

          <address className="min-w-0 not-italic lg:col-span-5 lg:self-end">
            <p className="font-display text-[34px] leading-none font-bold">{contact.name}</p>
            <p className="mt-2 text-[16px] text-slate-400">{contact.company}</p>
            <ul className="mt-8 divide-y divide-white/12 border-y border-white/12">
              <li>
                <a href={contact.phoneHref} className={linkClass}>
                  {contact.phoneDisplay}
                  <Kicker className="text-slate-400">Call</Kicker>
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className={linkClass}>
                  <span className="[overflow-wrap:anywhere]">{contact.email}</span>
                  <Kicker className="text-slate-400">Email</Kicker>
                </a>
              </li>
              {contact.sites.map((site) => (
                <li key={site.href}>
                  <a
                    href={site.href}
                    target={site.pillar === "Book" ? undefined : "_blank"}
                    rel={site.pillar === "Book" ? undefined : "noopener"}
                    className={linkClass}
                  >
                    <span className="[overflow-wrap:anywhere]">{site.label}</span>
                    <Kicker className="text-slate-400">{site.pillar}</Kicker>
                  </a>
                </li>
              ))}
            </ul>
          </address>
        </div>
      </Container>
    </Band>
  );
}
