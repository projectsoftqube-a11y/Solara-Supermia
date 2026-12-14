/**
 * Content for /dental-growth-and-rcm: Softqube's Grow + Book + Collect offer
 * (digital marketing, the Solara AI receptionist and ConvergeFlow RCM).
 *
 * Every figure and claim here comes from the "Softqube Dental Growth and RCM"
 * brochure (v2, December 2026). Change prices here and nowhere else.
 */

import type { Faq } from "@/content/faqs";
import type { Photo } from "@/content/photos";

export const GROWTH_RCM_PATH = "/dental-growth-and-rcm";

/** The Christmas offer. Banners and offer prices hide themselves after `endsOn`. */
export const CHRISTMAS_OFFER = {
  /** Last day to sign up, inclusive (ISO date). */
  endsOn: "2026-12-31",
  endsLabel: "31 December 2026",
  headline: "20% off · First month free · Full money-back guarantee",
  detail:
    "20% off for your first 12 months, the first month free on every service and a full money-back guarantee.",
} as const;

export const growthPhotos = {
  hero: {
    src: "/images/growth/growth-hero-patient-laughing.webp",
    alt: "Patient laughing in a dental chair while a hygienist smiles beside him",
  },
  grow: {
    src: "/images/growth/growth-patient-phone.webp",
    alt: "Woman at home smiling at her phone while looking for a dental practice",
  },
  collect: {
    src: "/images/growth/growth-front-desk-paperwork.webp",
    alt: "Receptionist going over appointment paperwork with a patient at the front desk",
  },
} satisfies Record<string, Photo>;

export type Pillar = "grow" | "book" | "collect";

export const PILLARS: Record<Pillar, { name: string; service: string; outcome: string }> = {
  grow: { name: "Grow", service: "End-to-end digital marketing", outcome: "Found online" },
  book: { name: "Book", service: "AI Receptionist", outcome: "Booked by AI" },
  collect: { name: "Collect", service: "Full dental RCM", outcome: "Paid on time" },
};

export const leaks: { pillar: Pillar; stage: string; problem: string }[] = [
  {
    pillar: "grow",
    stage: "Before the call",
    problem:
      "Competitors outrank you on Google Maps, your site is hard to book on mobile, and AI tools such as ChatGPT do not mention you.",
  },
  {
    pillar: "book",
    stage: "At the front desk",
    problem:
      "Calls go to voicemail after hours and at lunch, cancelled slots stay empty, and recalls and reviews depend on spare time.",
  },
  {
    pillar: "collect",
    stage: "After the visit",
    problem:
      "Benefits are verified late or not at all, claims are denied or sit unworked, and A/R keeps ageing.",
  },
];

export const judgedOn: { pillar: Pillar; team: string; metric: string }[] = [
  { pillar: "grow", team: "Marketing is judged on", metric: "Booked appointments" },
  { pillar: "book", team: "AI Receptionist on", metric: "Calls answered and slots filled" },
  { pillar: "collect", team: "RCM on", metric: "Money collected" },
];

export const audiences = [
  {
    title: "Owner-led practices",
    body: "A full growth, front-office and billing team without adding headcount.",
  },
  {
    title: "Groups and DSOs",
    body: "One standard playbook across every location, with location-level and roll-up reporting.",
  },
];

export type Service = { title: string; body: string };

export const growServices: Service[] = [
  {
    title: "Website design, development and maintenance",
    body: "A fast, mobile-first site with online booking, click-to-call, treatment pages, and insurance and fee information. Hosting, security updates and content changes are handled for you.",
  },
  {
    title: "SEO and local SEO",
    body: "Rank for “dentist near me” and high-value treatments such as implants, Invisalign and emergency care. Includes Google Business Profile, technical SEO and treatment pages.",
  },
  {
    title: "AEO: answer engine optimisation",
    body: "Clear patient FAQs and schema markup, so Google AI Overviews and voice assistants can answer questions with your practice.",
  },
  {
    title: "GEO: generative engine optimisation",
    body: "Consistent entity information and citations across trusted sites, so ChatGPT, Perplexity and Gemini can recognise and recommend your practice.",
  },
  {
    title: "PPC",
    body: "Google Ads for ready-to-book patients, with dedicated landing pages and call and booking tracking. Ad spend is reviewed against booked appointments.",
  },
  {
    title: "Social media",
    body: "A content calendar, reels and short video, community management, and Facebook and Instagram campaigns aimed at patients near you.",
  },
];

export const bookFeatures: Service[] = [
  {
    title: "Patient management",
    body: "Identifies new and existing patients, captures and updates details, answers common questions on hours, location, services and insurance accepted, and hands off to your team when a person is needed.",
  },
  {
    title: "Appointment management",
    body: "Books, reschedules, confirms and cancels appointments by voice or message, following your providers, operatories and scheduling rules.",
  },
  {
    title: "Deep Open Dental integration",
    body: "Reads live availability and writes appointments, patient records and notes back to Open Dental, so there is no double entry.",
  },
  {
    title: "Fill the Slot outbound calls",
    body: "When a slot opens, the AI calls and messages patients on your waitlist, recall and unscheduled-treatment lists until it is filled.",
  },
  {
    title: "SMS, WhatsApp and email",
    body: "Confirmations, reminders, recalls and two-way conversations on the channel each patient prefers.",
  },
  {
    title: "Form builder",
    body: "Digital intake, medical history and consent forms sent before the visit, with completed forms attached to the patient record.",
  },
  {
    title: "Review management",
    body: "Automatic review requests after visits, with monitoring and response support for your Google reviews.",
  },
  {
    title: "Safe from day one",
    body: "Emergencies are routed to your team straight away. A BAA is signed before any patient data is shared.",
  },
];

export const callFlow = [
  "Patient calls or messages",
  "AI answers and identifies the patient",
  "Appointment booked in Open Dental",
  "Confirmation and forms sent by SMS, WhatsApp or email",
];

export const rcmStages: { title: string; items: string[] }[] = [
  {
    title: "Before care",
    items: [
      "Insurance verification and eligibility",
      "Full benefits breakdown: deductibles, maximums, frequencies, waiting periods and coverage percentages",
      "Prior authorisation and pre-determination",
      "Open Dental updated before the patient arrives",
    ],
  },
  {
    title: "Claims",
    items: [
      "Dental coding and claim preparation",
      "Clean claim submission with attachments and narratives",
      "Claim status tracking and resubmission",
      "Medical cross-coding where it applies",
    ],
  },
  {
    title: "Payments",
    items: [
      "Payment and ERA/EOB posting",
      "Denial management and appeals",
      "Secondary claims",
      "Adjustments and write-offs to your rules",
    ],
  },
  {
    title: "A/R and reporting",
    items: [
      "Insurance A/R follow-up",
      "Patient statements and balance follow-up",
      "Monthly collections and ageing report",
      "Review call with your billing lead",
    ],
  },
];

export const rcmAlsoAvailable =
  "Fee schedule updates, provider credentialing support and clean-up of old A/R.";

export const rcmAssurances = [
  "BAA signed before any data is shared",
  "Results written back to Open Dental",
  "A named billing lead for your practice",
];

export type PricePlan = {
  name: string;
  tagline: string;
  /** e.g. "$399" or "Custom". */
  price: string;
  /** e.g. "/mo", "per location", "of insurance collections". */
  unit: string;
  /** Christmas offer price, e.g. "$319". Absent when the offer does not apply. */
  offer?: string;
  /** Prefix such as "From". */
  from?: boolean;
  inherit?: string;
  features: string[];
  featured?: boolean;
};

export const marketingPlans: PricePlan[] = [
  {
    name: "Essentials",
    tagline: "Building local presence",
    price: "$399",
    unit: "/mo",
    offer: "$319",
    features: [
      "Local SEO",
      "Google Business Profile",
      "Website hosting and maintenance",
      "Monthly report",
    ],
  },
  {
    name: "Growth",
    tagline: "Steady new-patient flow",
    price: "$749",
    unit: "/mo",
    offer: "$599",
    featured: true,
    inherit: "Everything in Essentials, plus:",
    features: [
      "Treatment-page SEO",
      "AEO and GEO",
      "Google Ads management",
      "Social media",
      "A monthly review call",
    ],
  },
  {
    name: "Dominate",
    tagline: "Competitive metros and groups",
    price: "$1,199",
    unit: "/mo",
    offer: "$959",
    inherit: "Everything in Growth, plus:",
    features: [
      "Multi-location SEO (up to 3 sites)",
      "Advanced PPC and retargeting",
      "2 short videos a month",
      "Website refresh",
    ],
  },
];

export const marketingNote =
  "New website design and build: from $2,500 one-time. Ad spend is paid to Google and Meta at cost, with no markup.";

export const receptionistPlans: PricePlan[] = [
  {
    name: "Essentials",
    tagline: "Solo practices · billed annually",
    price: "$149",
    unit: "/mo",
    offer: "$119",
    features: [
      "24/7 inbound voice AI",
      "Chat AI on web and SMS",
      "Confirmations and reminders",
      "Open Dental sync",
      "1,500 AI minutes a month",
    ],
  },
  {
    name: "Pro",
    tagline: "Growing practices · billed annually",
    price: "$349",
    unit: "/mo",
    offer: "$279",
    featured: true,
    inherit: "Everything in Essentials, plus:",
    features: [
      "Outbound voice AI (recall, reminders, waitlist)",
      "Fill the Slot campaigns",
      "Smart scheduling, form builder, visit notes",
      "5,000 AI minutes a month",
    ],
  },
  {
    name: "Enterprise",
    tagline: "Groups and DSOs",
    price: "Custom",
    unit: "per location",
    inherit: "Everything in Pro, plus:",
    features: [
      "Multi-location roll-up, revenue analytics",
      "Role-based access, custom integrations",
      "A dedicated Customer Success Manager",
      "Unlimited AI minutes",
    ],
  },
];

export const receptionistNote =
  "All plans: automated eligibility check at intake, Open Dental integration, unlimited concurrent calls.";

export const rcmPlans: PricePlan[] = [
  {
    name: "Verification",
    tagline:
      "Eligibility, full benefits breakdown and Open Dental updates for every scheduled patient.",
    price: "$499",
    unit: "/mo",
    from: true,
    offer: "From $399",
    features: [],
  },
  {
    name: "Full RCM",
    tagline:
      "Verification, claims, payment posting, denial management, A/R follow-up and monthly reporting.",
    price: "4%",
    unit: "of insurance collections",
    offer: "3.2%",
    featured: true,
    features: [],
  },
];

export const bundle = {
  name: "Complete Practice bundle",
  title: "Grow + Book + Collect, together.",
  body: "Growth marketing and AI Receptionist Pro at 20% off the $1,098 list price, with Full RCM at 3.5% of collections.",
  price: "$878",
  listPrice: "$1,098",
  rcm: "+ RCM at 3.5%",
  includes: ["Growth marketing", "AI Receptionist Pro", "Full RCM"],
};

export const discounts = [
  { label: "Any two services", body: "20% off your marketing plan." },
  { label: "Five or more locations", body: "Custom DSO pricing." },
];

/** "Pricing at a glance" rows. `offer` is shown only while the Christmas offer runs. */
export const priceTable: {
  group: string;
  rows: { plan: string; price: string; offer: string }[];
}[] = [
  {
    group: "Digital marketing",
    rows: [
      { plan: "Essentials", price: "$399/mo", offer: "$319" },
      { plan: "Growth", price: "$749/mo", offer: "$599" },
      { plan: "Dominate", price: "$1,199/mo", offer: "$959" },
      { plan: "New website design and build", price: "From $2,500 one-time", offer: "–" },
    ],
  },
  {
    group: "AI Receptionist (billed annually)",
    rows: [
      { plan: "Essentials", price: "$149/mo", offer: "$119" },
      { plan: "Pro", price: "$349/mo", offer: "$279" },
      { plan: "Enterprise", price: "Custom per location", offer: "–" },
    ],
  },
  {
    group: "Full dental RCM",
    rows: [
      { plan: "Verification", price: "From $499/mo", offer: "From $399" },
      { plan: "Full RCM", price: "4% of insurance collections", offer: "3.2%" },
    ],
  },
  {
    group: "Bundle",
    rows: [
      {
        plan: "Complete Practice bundle",
        price: "$878/mo + RCM at 3.5%",
        offer: "Free first month and the guarantee",
      },
    ],
  },
];

export const finePrint =
  "Prices are per location in US dollars. Marketing and RCM are month-to-month; AI Receptionist plans are billed annually and can be cancelled anytime. No setup fee. The Christmas offer cannot be combined with the bundle discount; bundle customers also get the free first month and the guarantee, which refunds Softqube fees if you are not satisfied in your first 30 paid days. Ad spend is not refundable.";

export const reasons = [
  {
    title: "One accountable team",
    body: "Website, SEO, ads, social, AI Receptionist and RCM run by one team. No finger-pointing.",
  },
  {
    title: "Built around Open Dental",
    body: "Appointments, patient records, verification results and payments all land in the system your team already uses.",
  },
  {
    title: "Judged on outcomes",
    body: "Booked appointments, calls answered, slots filled and money collected, reported every month.",
  },
  {
    title: "Run by operators",
    body: "Softqube combines its own software, AI and service teams, so growth, front office and billing are managed side by side.",
  },
];

export const startSteps = [
  {
    title: "Free practice audit",
    body: "A 30-minute review of your online visibility, missed calls and insurance A/R.",
  },
  {
    title: "Your plan",
    body: "A written proposal showing which services fit and what they cost.",
  },
  {
    title: "Setup",
    body: "BAA signed, Open Dental connected, AI Receptionist live in under 48 hours.",
  },
  {
    title: "Monthly review",
    body: "One report and one call covering growth, front office and billing.",
  },
];

export const contact = {
  name: "Hari Patel",
  company: "Softqube Technologies",
  phoneDisplay: "+1 (512) 733-3085",
  phoneHref: "tel:+15127333085",
  email: "hari@softqubes.com",
  sites: [
    { label: "www.softqubes.com", href: "https://www.softqubes.com", pillar: "Grow" },
    { label: "solara.supermia.ai", href: "https://solara.supermia.ai", pillar: "Book" },
    { label: "www.convergeflow.si", href: "https://www.convergeflow.si", pillar: "Collect" },
  ],
};

export const growthFaqs: Faq[] = [
  {
    id: "growth-what-is-included",
    question: "What do Grow, Book and Collect each cover?",
    answer:
      "Grow is end-to-end digital marketing: website, SEO, AEO, GEO, PPC and social media. Book is a 24/7 AI receptionist, powered by Solara Dental AI, for calls, scheduling, reminders, forms and reviews. Collect is full dental revenue cycle management by ConvergeFlow: verification, claims, payment posting and A/R. One team runs all three, with one monthly report and one invoice.",
  },
  {
    id: "growth-one-service",
    question: "Can I start with just one service?",
    answer:
      "Yes. You can start with digital marketing, the AI receptionist or RCM on its own, or take all three. Any two services take 20% off your marketing plan, and the Complete Practice bundle combines Growth marketing, AI Receptionist Pro and Full RCM.",
  },
  {
    id: "growth-bundle-price",
    question: "How much is the Complete Practice bundle?",
    answer:
      "The bundle costs $878 a month plus Full RCM at 3.5% of insurance collections. That is Growth marketing and AI Receptionist Pro at 20% off their $1,098 list price. Bundle customers also get the first month free and the money-back guarantee.",
  },
  {
    id: "growth-christmas-offer",
    question: "What is the Christmas offer?",
    answer:
      "Sign up by 31 December 2026 for 20% off your first 12 months, the first month free on every service and a full money-back guarantee. The Christmas offer cannot be combined with the bundle discount.",
  },
  {
    id: "growth-guarantee",
    question: "How does the money-back guarantee work?",
    answer:
      "The guarantee refunds Softqube fees if you are not satisfied in your first 30 paid days. Ad spend paid to Google and Meta is not refundable.",
  },
  {
    id: "growth-go-live",
    question: "How quickly does the AI receptionist go live?",
    answer:
      "In under 48 hours. A BAA is signed, Open Dental is connected, and the AI receptionist starts answering calls and messages 24/7.",
  },
  {
    id: "growth-contract",
    question: "Is there a setup fee or a long contract?",
    answer:
      "There is no setup fee. Marketing and RCM are month-to-month. AI Receptionist plans are billed annually and can be cancelled anytime. Prices are per location in US dollars.",
  },
  {
    id: "growth-open-dental",
    question: "Does everything work with Open Dental?",
    answer:
      "Yes. The AI receptionist reads live availability and writes appointments, patient records and notes back to Open Dental. RCM writes verification results and payments back to Open Dental, so your team works in the system it already uses.",
  },
  {
    id: "growth-dso",
    question: "Do you work with dental groups and DSOs?",
    answer:
      "Yes. Groups get one standard playbook across every location, with location-level and roll-up reporting. Practices with five or more locations get custom DSO pricing.",
  },
];
