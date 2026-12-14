import {
  ArrowRight,
  Building2,
  CalendarCheck,
  ChartColumn,
  Check,
  ChevronRight,
  CircleCheck,
  ClipboardList,
  FileText,
  Gift,
  Globe,
  Headphones,
  Mail,
  MapPin,
  MessageSquareText,
  MessagesSquare,
  Phone,
  PhoneOutgoing,
  PlugZap,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  UserCheck,
  UserRound,
  Video,
  Wallet,
  type LucideIcon,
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
  receptionistNote,
  receptionistPlans,
  type Pillar,
  type PricePlan,
} from "@/content/growth-rcm";

/* ── Pillar colours: Grow teal, Book coral, Collect amber ─────────────── */

const PILLAR_STYLE: Record<
  Pillar,
  { icon: LucideIcon; pill: string; tile: string; bar: string; onNight: string; node: string }
> = {
  grow: {
    icon: TrendingUp,
    pill: "bg-[#16C4B3]/12 text-[#0B6B62] ring-[#16C4B3]/30",
    tile: "bg-[#16C4B3]/12 text-[#0B7F74]",
    bar: "before:bg-[#16C4B3]",
    onNight: "text-[#5EEAD4]",
    node: "bg-[#16C4B3] text-[#04201D]",
  },
  book: {
    icon: Headphones,
    pill: "bg-[#FF6A55]/10 text-[#B23520] ring-[#FF6A55]/30",
    tile: "bg-[#FF6A55]/10 text-[#C13A22]",
    bar: "before:bg-[#FF6A55]",
    onNight: "text-[#FF9B8A]",
    node: "bg-[#FF6A55] text-[#2A0A04]",
  },
  collect: {
    icon: ShieldCheck,
    pill: "bg-[#FFB23E]/18 text-[#7A4A00] ring-[#FFB23E]/40",
    tile: "bg-[#FFB23E]/18 text-[#8A5300]",
    bar: "before:bg-[#FFB23E]",
    onNight: "text-[#FFC970]",
    node: "bg-[#FFB23E] text-[#2B1A00]",
  },
};

function PillarPill({ pillar }: { pillar: Pillar }) {
  const p = PILLARS[pillar];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[14px] font-semibold ring-1 ${PILLAR_STYLE[pillar].pill}`}
    >
      {p.name} · {p.service}
    </span>
  );
}

/* Card hover (same as the Softqube page): fills dark ink with white text on hover. */
const HOVER_FILL = "transition-colors duration-300 hover:bg-[#0A1A1F]";
const HOVER_TEXT = "transition-colors duration-300 group-hover:text-white";
const HOVER_BODY = "transition-colors duration-300 group-hover:text-white/85";
const HOVER_TILE = "transition-colors duration-300 group-hover:bg-white/10";

function IconTile({ icon: Icon, className }: { icon: LucideIcon; className: string }) {
  return (
    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${className}`}>
      <Icon className="h-5 w-5" aria-hidden="true" />
    </span>
  );
}

/* ── Christmas offer card + the three leaks ───────────────────────────── */

export function OfferCard() {
  return (
    <OfferGate>
      <div className="reveal flex flex-col gap-6 rounded-[28px] bg-[#B8321D] p-6 text-white shadow-[0_30px_70px_-40px_rgba(184,50,29,0.9)] sm:p-8 lg:flex-row lg:items-center lg:gap-10 lg:p-10">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/15">
          <Gift className="h-6 w-6" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-bold tracking-[0.2em] text-white/80 uppercase">
            Christmas offer · Sign up by {CHRISTMAS_OFFER.endsLabel}
          </p>
          <p className="mt-2 font-display text-2xl leading-snug font-bold text-balance sm:text-[28px]">
            {CHRISTMAS_OFFER.headline}
          </p>
          <p className="mt-2 max-w-3xl text-[16px] leading-relaxed text-white/85">
            {CHRISTMAS_OFFER.detail}
          </p>
        </div>
        <Link
          href="/schedule-call"
          className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 self-start rounded-full bg-white px-7 text-[16px] font-bold text-[#B8321D] transition hover:bg-[#FFF3EF] lg:self-center"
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
        <OfferCard />

        <div className="mt-20 sm:mt-28">
          <SectionHeading
            eyebrow="The challenge"
            id="challenge"
            title="Your practice leaks patients and revenue in three places."
            highlight="in three places."
            intro="Most practices buy marketing from one vendor, phones from another and billing from a third. Nobody owns the gaps between them, and that is where patients and revenue are lost."
          />
        </div>

        <ol className="mt-14 grid gap-5 lg:grid-cols-3 lg:gap-0">
          {leaks.map((leak, i) => {
            const style = PILLAR_STYLE[leak.pillar];
            return (
              <li key={leak.stage} className="reveal relative flex lg:pr-10 lg:last:pr-0">
                <article
                  className={`relative flex flex-1 flex-col overflow-hidden rounded-[28px] bg-white p-7 ring-1 ring-slate-900/5 before:absolute before:inset-x-0 before:top-0 before:h-1.5 sm:p-8 ${style.bar}`}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-display text-[44px] leading-none font-extrabold text-slate-900 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <IconTile icon={[MapPin, Phone, FileText][i]!} className={style.tile} />
                  </div>
                  <h3 className="mt-6 font-display text-[22px] font-bold text-slate-900">
                    {leak.stage}
                  </h3>
                  <p className="mt-3 flex-1 text-[17px] leading-relaxed text-slate-600">
                    {leak.problem}
                  </p>
                  <div className="mt-7 border-t border-dashed border-slate-900/15 pt-5">
                    <p className="text-[12px] font-bold tracking-[0.18em] text-slate-500 uppercase">
                      Closed by
                    </p>
                    <div className="mt-3">
                      <PillarPill pillar={leak.pillar} />
                    </div>
                  </div>
                </article>
                {i < leaks.length - 1 && (
                  <ChevronRight
                    aria-hidden="true"
                    className="absolute top-1/2 right-1 hidden h-7 w-7 -translate-y-1/2 text-slate-300 lg:block"
                  />
                )}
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
      <Container>
        <SectionHeading
          eyebrow="The Softqube difference"
          id="difference"
          tone="night"
          title="One accountable team runs all three, on one set of numbers."
          highlight="one set of numbers."
        />

        {/* The patient journey: three nodes joined by a dashed rail. */}
        <ol className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          <span
            aria-hidden="true"
            className="absolute top-8 right-[16%] left-[16%] hidden border-t-2 border-dashed border-white/20 md:block"
          />
          {judgedOn.map((item) => {
            const style = PILLAR_STYLE[item.pillar];
            const pillar = PILLARS[item.pillar];
            const Icon = style.icon;
            return (
              <li
                key={item.pillar}
                className="reveal relative flex flex-col items-start md:items-center md:text-center"
              >
                <span
                  className={`relative grid h-16 w-16 place-items-center rounded-full ring-8 ring-[#0A1A1F] ${style.node}`}
                >
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-display text-[30px] leading-none font-extrabold">
                  {pillar.name}
                </h3>
                <p className={`mt-2 text-[17px] font-semibold ${style.onNight}`}>
                  {pillar.outcome}
                </p>
                <div className="mt-6 w-full max-w-[340px] rounded-3xl border border-white/10 bg-white/5 p-5 text-left md:text-center">
                  <p className="text-[12px] font-bold tracking-[0.18em] text-slate-400 uppercase">
                    {item.team}
                  </p>
                  <p className="mt-2 font-display text-xl leading-snug font-bold text-white">
                    {item.metric}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <ul className="mt-14 flex flex-wrap items-center gap-3 border-t border-white/10 pt-8 md:justify-center">
          {["One team", "One monthly report", "One invoice", "Connected to Open Dental"].map(
            (label) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-[15px] font-semibold text-slate-200"
              >
                <CircleCheck className="h-4 w-4 text-[#16C4B3]" aria-hidden="true" />
                {label}
              </li>
            ),
          )}
        </ul>

        <div className="mt-20">
          <h3 className="font-display text-[28px] font-bold sm:text-[34px]">Built for both</h3>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {audiences.map((a, i) => {
              const Icon = i === 0 ? UserRound : Building2;
              return (
                <div
                  key={a.title}
                  className="reveal flex gap-5 rounded-[28px] border border-white/10 bg-white/[0.04] p-7 sm:p-8"
                >
                  <IconTile icon={Icon} className="bg-white/10 text-[#FFB23E]" />
                  <div className="min-w-0">
                    <h4 className="font-display text-xl font-bold">{a.title}</h4>
                    <p className="mt-2 text-[17px] leading-relaxed text-slate-300">{a.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </Band>
  );
}

/* ── Grow ─────────────────────────────────────────────────────────────── */

const GROW_ICONS: LucideIcon[] = [Globe, MapPin, MessageSquareText, Sparkles, Target, Video];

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
              <figcaption className="absolute right-4 bottom-4 left-4 rounded-2xl bg-white/95 px-5 py-4 text-[15px] leading-snug font-semibold text-slate-800 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.6)] sm:right-auto sm:max-w-[320px]">
                Found on Google, in AI answers and on social, then booked in one tap.
              </figcaption>
            </figure>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <ul className="grid gap-3">
              {growServices.map((s, i) => (
                <li
                  key={s.title}
                  className={`reveal group grid grid-cols-[auto_minmax(0,1fr)] gap-5 rounded-3xl bg-white px-5 py-7 ring-1 ring-slate-900/8 sm:px-6 ${HOVER_FILL}`}
                >
                  <IconTile
                    icon={GROW_ICONS[i]!}
                    className={`${PILLAR_STYLE.grow.tile} ${HOVER_TILE} group-hover:text-[#5EEAD4]`}
                  />
                  <div>
                    <h3
                      className={`font-display text-[21px] leading-snug font-bold text-slate-900 ${HOVER_TEXT}`}
                    >
                      {s.title}
                    </h3>
                    <p className={`mt-2 text-[17px] leading-relaxed text-slate-600 ${HOVER_BODY}`}>
                      {s.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <ReportPanel />
          </div>
        </div>
      </Container>
    </Band>
  );
}

/** "One monthly report": a decorative report layout with no figures. */
function ReportPanel() {
  const tiles = [
    { icon: CalendarCheck, label: "Bookings" },
    { icon: Phone, label: "Calls from Google" },
    { icon: MapPin, label: "Map pack rankings" },
    { icon: Wallet, label: "Cost per booking" },
  ];
  return (
    <div className="reveal mt-10 grid gap-8 overflow-hidden rounded-[32px] bg-[#0A1A1F] p-7 text-white sm:p-9 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] xl:items-center">
      <div>
        <p className="text-[12px] font-bold tracking-[0.2em] text-[#5EEAD4] uppercase">
          Grow · Reporting
        </p>
        <h3 className="mt-3 font-display text-[28px] font-bold">One monthly report</h3>
        <p className="mt-3 text-[17px] leading-relaxed text-slate-300">
          Rankings, AI visibility, calls, bookings and cost per booked appointment, all in one
          place.
        </p>
        <p className="mt-6 flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-[15px] leading-relaxed text-slate-200">
          <Headphones className="mt-0.5 h-5 w-5 shrink-0 text-[#FF9B8A]" aria-hidden="true" />
          Every enquiry your marketing creates is answered by the AI Receptionist, so no lead waits
          for a call back.
        </p>
      </div>

      <figure>
        <div className="rounded-3xl bg-white p-4 text-slate-900 sm:p-5" aria-hidden="true">
          <div className="flex items-center justify-between gap-3">
            <span className="font-display text-[15px] font-bold">Monthly growth report</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-2">
            {tiles.map(({ icon: Icon, label }) => (
              <div key={label} className="rounded-xl bg-slate-50 p-2.5 ring-1 ring-slate-900/5">
                <Icon className="h-4 w-4 text-[#0B7F74]" />
                <span className="mt-1.5 block text-[12px] leading-tight text-slate-500">
                  {label}
                </span>
                <span className="mt-1 block text-[13px] font-bold">Your data</span>
              </div>
            ))}
          </div>
          <div className="mt-2 rounded-xl bg-slate-50 p-3 ring-1 ring-slate-900/5">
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
        </div>
      </figure>
    </div>
  );
}

/* ── Book ─────────────────────────────────────────────────────────────── */

const BOOK_ICONS: LucideIcon[] = [
  UserCheck,
  CalendarCheck,
  PlugZap,
  PhoneOutgoing,
  MessagesSquare,
  ClipboardList,
  Star,
  ShieldCheck,
];

/** A practice's mobile booking screen, drawn in CSS (decorative). */
function PhoneMock() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[300px]">
      <div className="absolute -inset-x-6 top-10 bottom-0 rounded-[40px] bg-[#FF6A55]/10" />
      <div className="relative rounded-[44px] bg-[#0A1A1F] p-3 shadow-[0_40px_80px_-40px_rgba(10,26,31,0.8)]">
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
      <span className="float-chip absolute top-1/3 left-0 inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-[13px] font-bold whitespace-nowrap text-slate-900 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.5)] ring-1 ring-slate-900/5 sm:-left-12">
        <CircleCheck className="h-4 w-4 text-[#0B7F74]" />
        Booked in Open Dental
      </span>
    </div>
  );
}

export function BookSection() {
  return (
    <Band tone="cream" aria-labelledby="book">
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
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#0A1A1F] px-5 py-2.5 text-[15px] font-bold text-white">
                <RefreshCw className="h-4 w-4 text-[#FFB23E]" aria-hidden="true" />
                Live in under 48 hours
              </span>
              <Link
                href="/platform/ai-dental-receptionist"
                className="inline-flex min-h-11 items-center gap-1.5 text-[16px] font-bold text-[#B23520] underline decoration-[#FF6A55]/40 underline-offset-4 hover:decoration-[#B23520]"
              >
                How the AI dental receptionist works
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <PhoneMock />
          </div>
        </div>

        {/* Hairline grid: each tile fills dark on hover. */}
        <ul className="mt-20 grid gap-px overflow-hidden rounded-[32px] bg-slate-900/8 ring-1 ring-slate-900/8 sm:grid-cols-2 xl:grid-cols-4">
          {bookFeatures.map((f, i) => (
            <li
              key={f.title}
              className={`group flex flex-col gap-5 bg-white p-7 sm:p-8 ${HOVER_FILL}`}
            >
              <IconTile
                icon={BOOK_ICONS[i]!}
                className={`${PILLAR_STYLE.book.tile} ${HOVER_TILE} group-hover:text-[#FF9B8A]`}
              />
              <div>
                <h3
                  className={`font-display text-[19px] leading-snug font-bold text-slate-900 ${HOVER_TEXT}`}
                >
                  {f.title}
                </h3>
                <p className={`mt-2 text-[16px] leading-relaxed text-slate-600 ${HOVER_BODY}`}>
                  {f.body}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-16">
          <h3 className="font-display text-[26px] font-bold text-slate-900 sm:text-[30px]">
            How a call flows
          </h3>
          <ol className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4 xl:gap-0">
            {callFlow.map((step, i) => (
              <li key={step} className="reveal relative flex xl:pr-8 xl:last:pr-0">
                <div
                  className={`group flex flex-1 items-center gap-4 rounded-3xl bg-white p-5 ring-1 ring-slate-900/5 ${HOVER_FILL}`}
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#0A1A1F] font-display text-[17px] font-extrabold text-white transition-colors duration-300 group-hover:bg-white/10">
                    {i + 1}
                  </span>
                  <span
                    className={`text-[16px] leading-snug font-semibold text-slate-800 ${HOVER_TEXT}`}
                  >
                    {step}
                  </span>
                </div>
                {i < callFlow.length - 1 && (
                  <ChevronRight
                    aria-hidden="true"
                    className="absolute top-1/2 right-0.5 hidden h-6 w-6 -translate-y-1/2 text-slate-300 xl:block"
                  />
                )}
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Band>
  );
}

/* ── Collect ──────────────────────────────────────────────────────────── */

const RCM_ICONS: LucideIcon[] = [ShieldCheck, FileText, Wallet, ChartColumn];

export function CollectSection() {
  return (
    <Band tone="white" aria-labelledby="collect">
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
            <ul className="mt-9 space-y-3">
              {rcmAssurances.map((a) => (
                <li
                  key={a}
                  className="flex items-center gap-3 text-[17px] font-semibold text-slate-800"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#FFB23E]/20 text-[#8A5300]">
                    <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                  </span>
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
              className="aspect-[4/3] h-auto w-full rounded-[32px] object-cover object-[40%_center]"
            />
          </div>
        </div>

        <ol className="mt-20 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {rcmStages.map((stage, i) => (
            <li
              key={stage.title}
              className={`reveal relative overflow-hidden rounded-[28px] bg-[#FFF9F2] p-7 ring-1 ring-slate-900/5 before:absolute before:inset-x-0 before:top-0 before:h-1.5 ${
                i === rcmStages.length - 1 ? "before:bg-[#C13A22]" : PILLAR_STYLE.collect.bar
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-[40px] leading-none font-extrabold text-slate-900 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {(() => {
                  const Icon = RCM_ICONS[i]!;
                  return <Icon className="h-6 w-6 text-slate-500" aria-hidden="true" />;
                })()}
              </div>
              <h3 className="mt-5 font-display text-[21px] font-bold text-slate-900">
                {stage.title}
              </h3>
              <ul className="mt-4 divide-y divide-slate-900/8">
                {stage.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 py-3 text-[16px] leading-relaxed text-slate-700"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9761A]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <p className="mt-6 flex items-start gap-3 rounded-3xl bg-[#FFF9F2] p-5 text-[16px] leading-relaxed text-slate-700 ring-1 ring-slate-900/5 sm:items-center">
          <Plus className="mt-0.5 h-5 w-5 shrink-0 text-[#C13A22] sm:mt-0" aria-hidden="true" />
          <span>
            <strong className="font-bold text-slate-900">Also available:</strong> {rcmAlsoAvailable}
          </span>
        </p>
      </Container>
    </Band>
  );
}

/* ── Pricing ──────────────────────────────────────────────────────────── */

function OfferPill({ children, onDark }: { children: ReactNode; onDark?: boolean }) {
  return (
    <OfferGate>
      <span
        className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[14px] font-bold ${
          onDark ? "bg-white text-[#B23520]" : "bg-[#FF6A55]/10 text-[#B23520]"
        }`}
      >
        <Gift className="h-4 w-4" aria-hidden="true" />
        Christmas {children}
      </span>
    </OfferGate>
  );
}

function PlanCard({ plan }: { plan: PricePlan }) {
  const dark = plan.featured;
  return (
    <article
      className={`reveal flex flex-col rounded-[28px] p-7 sm:p-8 ${
        dark ? "bg-[#0A1A1F] text-white" : "bg-white ring-1 ring-slate-900/8"
      }`}
    >
      <h4 className="font-display text-2xl font-bold">{plan.name}</h4>
      <p className={`mt-1 text-[15px] ${dark ? "text-slate-300" : "text-slate-500"}`}>
        {plan.tagline}
      </p>
      <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
        {plan.from && (
          <span className={`text-[16px] ${dark ? "text-slate-300" : "text-slate-500"}`}>From</span>
        )}
        <span className="font-display text-[44px] leading-none font-extrabold tracking-tight">
          {plan.price}
        </span>
        <span className={`text-[16px] ${dark ? "text-slate-300" : "text-slate-500"}`}>
          {plan.unit}
        </span>
      </p>
      {plan.offer && <OfferPill onDark={dark}>{plan.offer}</OfferPill>}
      {plan.features.length > 0 && (
        <div className={`mt-6 border-t pt-6 ${dark ? "border-white/10" : "border-slate-900/8"}`}>
          {plan.inherit && (
            <p
              className={`text-[14px] font-semibold ${dark ? "text-slate-300" : "text-slate-500"}`}
            >
              {plan.inherit}
            </p>
          )}
          <ul className="mt-3 space-y-2.5">
            {plan.features.map((f) => (
              <li key={f} className="flex gap-2.5 text-[16px] leading-snug">
                <Check
                  className={`mt-0.5 h-4 w-4 shrink-0 ${dark ? "text-[#5EEAD4]" : "text-[#0B7F74]"}`}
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
  columns,
}: {
  pillar: Pillar;
  title: string;
  badge: string;
  plans: PricePlan[];
  note?: string;
  columns: string;
}) {
  return (
    <div className="mt-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="flex items-center gap-3 font-display text-[26px] font-bold text-slate-900 sm:text-[30px]">
          <IconTile icon={PILLAR_STYLE[pillar].icon} className={PILLAR_STYLE[pillar].tile} />
          {title}
        </h3>
        <span
          className={`rounded-full px-4 py-1.5 text-[14px] font-semibold ring-1 ${PILLAR_STYLE[pillar].pill}`}
        >
          {badge}
        </span>
      </div>
      <div className={`mt-7 grid gap-5 ${columns}`}>
        {plans.map((plan) => (
          <PlanCard key={plan.name} plan={plan} />
        ))}
      </div>
      {note && (
        <p className="mt-5 flex gap-2.5 text-[15px] leading-relaxed text-slate-600">
          <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0B7F74]" aria-hidden="true" />
          {note}
        </p>
      )}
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

        <OfferGate>
          <p className="mt-10 flex flex-col gap-3 rounded-3xl border border-[#FF6A55]/30 bg-white p-5 text-[16px] leading-relaxed text-slate-700 sm:flex-row sm:items-center sm:gap-5 sm:p-6">
            <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#B8321D] px-4 py-2 text-[13px] font-bold tracking-[0.12em] text-white uppercase sm:self-center">
              <Gift className="h-4 w-4" aria-hidden="true" />
              Christmas offer
            </span>
            <span>
              {CHRISTMAS_OFFER.detail}{" "}
              <strong className="text-[#B23520]">Sign up by {CHRISTMAS_OFFER.endsLabel}.</strong>
            </span>
          </p>
        </OfferGate>

        <PlanGroup
          pillar="grow"
          title="Digital marketing"
          badge="Grow"
          plans={marketingPlans}
          note={marketingNote}
          columns="lg:grid-cols-3"
        />
        <PlanGroup
          pillar="book"
          title="AI Receptionist"
          badge="Book · powered by Solara Dental AI"
          plans={receptionistPlans}
          note={receptionistNote}
          columns="lg:grid-cols-3"
        />
        <PlanGroup
          pillar="collect"
          title="Full dental RCM"
          badge="Collect · by ConvergeFlow"
          plans={rcmPlans}
          columns="md:grid-cols-2"
        />

        {/* The bundle */}
        <div className="reveal mt-16 grid gap-8 overflow-hidden rounded-[32px] bg-[#0A1A1F] p-7 text-white sm:p-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-center lg:p-12">
          <div>
            <p className="text-[12px] font-bold tracking-[0.2em] text-[#5EEAD4] uppercase">
              {bundle.name}
            </p>
            <h3 className="mt-3 font-display text-[30px] leading-tight font-extrabold sm:text-[38px]">
              {bundle.title}
            </h3>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-slate-300">
              {bundle.body}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {bundle.includes.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-white/12 bg-white/5 px-4 py-2 text-[14px] font-semibold text-slate-200"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-7 lg:text-right">
            <p className="font-display leading-none font-extrabold">
              <span className="text-[56px] sm:text-[64px]">{bundle.price}</span>
              <span className="text-[20px] text-slate-300">/mo</span>
            </p>
            <p className="mt-2 font-display text-[22px] font-bold text-[#5EEAD4]">{bundle.rcm}</p>
            <p className="mt-3 text-[15px] text-slate-300">
              20% off the <s>{bundle.listPrice}</s> list price
            </p>
            <p className="mt-1 text-[15px] text-slate-300">
              Free first month and the money-back guarantee
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {discounts.map((d, i) => (
            <p
              key={d.label}
              className="flex items-center gap-4 rounded-3xl bg-white p-5 text-[16px] text-slate-700 ring-1 ring-slate-900/5 sm:p-6"
            >
              <IconTile
                icon={i === 0 ? TrendingUp : Building2}
                className={i === 0 ? PILLAR_STYLE.grow.tile : PILLAR_STYLE.book.tile}
              />
              <span>
                <strong className="font-bold text-slate-900">{d.label}:</strong> {d.body}
              </span>
            </p>
          ))}
        </div>

        <h3 className="mt-20 font-display text-[26px] font-bold text-slate-900 sm:text-[30px]">
          Pricing at a glance
        </h3>
        <div className="mt-7">
          <OfferGate fallback={<PriceTable withOffer={false} />}>
            <PriceTable withOffer />
          </OfferGate>
        </div>
        <p className="mt-6 max-w-5xl border-l-2 border-slate-900/15 pl-5 text-[15px] leading-relaxed text-slate-600">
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
        <div className="grid gap-10 overflow-hidden rounded-[36px] bg-[#B8321D] p-8 text-white sm:p-12 lg:grid-cols-12 lg:gap-14 lg:p-16">
          <div className="lg:col-span-5">
            <span className="text-[12px] font-bold tracking-[0.2em] text-white/80 uppercase">
              Why Softqube
            </span>
            <h2
              id="why"
              className="mt-5 font-display text-[34px] leading-[1.06] font-extrabold tracking-[-0.025em] text-balance sm:text-5xl lg:text-[56px]"
            >
              One partner. <span className="block text-[#FFD3C4]">No gaps between vendors.</span>
            </h2>
          </div>
          <ol className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:col-span-7">
            {reasons.map((r, i) => (
              <li key={r.title} className="border-t border-white/25 pt-6">
                <span className="font-display text-[15px] font-bold text-white/70 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-[22px] font-bold">{r.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-white/90">{r.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Band>
  );
}

/* ── Let's talk ───────────────────────────────────────────────────────── */

export function ContactSection() {
  return (
    <Band tone="night" size="lg" aria-labelledby="talk">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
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
              <p className="mt-9 flex max-w-2xl gap-4 rounded-3xl bg-[#B8321D] p-5 text-[16px] leading-relaxed sm:p-6">
                <Gift className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <span>
                  <strong>Christmas offer:</strong> book your free practice audit by{" "}
                  {CHRISTMAS_OFFER.endsLabel} to lock in 20% off, your first month free and our full
                  money-back guarantee.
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

          <address className="min-w-0 rounded-[32px] bg-white p-7 text-slate-900 not-italic shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)] sm:p-9 lg:col-span-5">
            <p className="font-display text-[28px] font-bold">{contact.name}</p>
            <p className="text-[16px] text-slate-500">{contact.company}</p>
            <ul className="mt-6 divide-y divide-slate-900/8 border-t border-slate-900/8">
              <li>
                <a
                  href={contact.phoneHref}
                  className="flex min-h-12 items-center gap-3 py-3 text-[17px] font-semibold hover:text-[#B23520]"
                >
                  <Phone className="h-5 w-5 shrink-0 text-[#C13A22]" aria-hidden="true" />
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="flex min-h-12 items-center gap-3 py-3 text-[17px] font-semibold [overflow-wrap:anywhere] hover:text-[#B23520]"
                >
                  <Mail className="h-5 w-5 shrink-0 text-[#C13A22]" aria-hidden="true" />
                  {contact.email}
                </a>
              </li>
              {contact.sites.map((site) => (
                <li key={site.href}>
                  <a
                    href={site.href}
                    target={site.pillar === "Book" ? undefined : "_blank"}
                    rel={site.pillar === "Book" ? undefined : "noopener"}
                    className="flex min-h-12 items-center gap-3 py-3 text-[16px] font-semibold hover:text-[#B23520]"
                  >
                    <Globe className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="text-[13px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                        {site.pillar}
                      </span>
                      <span className="[overflow-wrap:anywhere]">{site.label}</span>
                    </span>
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
