import { Gift } from "lucide-react";
import type { Metadata } from "next";

import { FaqList, StepsSection } from "@/components/inner/ContentBlocks";
import { PageHero } from "@/components/inner/PageHero";
import { ButtonLink, PageShell } from "@/components/inner/PageShell";
import { OfferGate } from "@/components/growth/OfferGate";
import {
  BookSection,
  ChallengeSection,
  CollectSection,
  ContactSection,
  DifferenceSection,
  GrowSection,
  PricingSection,
  WhySection,
} from "@/components/growth/GrowthSections";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  CHRISTMAS_OFFER,
  GROWTH_RCM_PATH,
  growthFaqs,
  growthPhotos,
  startSteps,
} from "@/content/growth-rcm";
import { pageMetadata } from "@/lib/seo/metadata";
import { getPage } from "@/lib/seo/pages";
import { faqNode, webPageNode } from "@/lib/seo/schema";

const page = getPage(GROWTH_RCM_PATH);

export const metadata: Metadata = pageMetadata(page);

export default function DentalGrowthAndRcmPage() {
  return (
    <PageShell>
      <JsonLd
        nodes={[
          webPageNode({
            path: GROWTH_RCM_PATH,
            title: page.title,
            description: page.description,
            image: growthPhotos.hero.src,
            datePublished: page.datePublished,
            dateModified: page.lastModified,
            speakable: [".answer-block"],
          }),
          faqNode(GROWTH_RCM_PATH, growthFaqs),
        ]}
      />

      <PageHero
        eyebrow="Grow · Book · Collect"
        title="More patients. Every call answered. Every claim paid."
        highlight="Every call answered."
        answer="Softqube runs your dental practice's growth from one team: digital marketing that gets you found, a 24/7 AI receptionist powered by Solara that books straight into Open Dental, and full revenue cycle management by ConvergeFlow that gets claims paid. One team, one monthly report and one invoice."
        updated={page.lastModified}
        image={growthPhotos.hero}
        chips={["Live in under 48 hours", "Connected to Open Dental"]}
        imageNote={
          <OfferGate
            fallback={
              <p className="text-[15px] leading-relaxed text-slate-300">
                <strong className="text-white">No setup fee.</strong> Marketing and RCM are
                month-to-month.
              </p>
            }
          >
            <p className="flex gap-3 text-[15px] leading-relaxed text-slate-300">
              <Gift className="mt-0.5 h-5 w-5 shrink-0 text-[#FFB23E]" aria-hidden="true" />
              <span>
                <strong className="text-white">Christmas offer:</strong> 20% off for 12 months,
                first month free. Sign up by {CHRISTMAS_OFFER.endsLabel}.
              </span>
            </p>
          </OfferGate>
        }
        actions={
          <>
            <ButtonLink href="/schedule-call">Book a free practice audit</ButtonLink>
            <ButtonLink href="#pricing" variant="ghost">
              See pricing
            </ButtonLink>
          </>
        }
        facts={[
          { value: "One team", label: "Marketing, front office and billing" },
          { value: "One report", label: "Growth, calls and collections every month" },
          { value: "Under 48 hrs", label: "To get the AI receptionist live" },
          { value: "$0", label: "Setup fee on every service" },
        ]}
      />

      <ChallengeSection />
      <DifferenceSection />
      <GrowSection />
      <BookSection />
      <CollectSection />
      <PricingSection />
      <WhySection />

      <StepsSection heading="How do you get started with Softqube?" items={startSteps} />

      <FaqList
        faqs={growthFaqs}
        title="Questions about Grow, Book and Collect"
        contactCard={false}
      />

      <ContactSection />
    </PageShell>
  );
}
