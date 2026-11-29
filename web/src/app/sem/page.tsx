import type { Metadata } from "next";
import ServiceNav from "../components/ServiceNav";
import SiteFooter from "../components/SiteFooter";
import ServiceCta from "../components/ServiceCta";
import FreeConsultationCta from "../components/FreeConsultationCta";
import BlogArticlesSection from "../components/BlogArticlesSection";
import ServiceAreaMap from "../components/ServiceAreaMap";
import FaqSection from "../components/FaqSection";
import ServiceHero from "../components/ServiceHero";
import { BeforeAfter, PricingTiers, ProblemBlock } from "../components/kit/Blocks";

export const metadata: Metadata = {
  title: "Google Ads & SEM Australia — Lucaseo | Fast Results",
  description: "Optimised Google Ads. Same budget, 3x more customers. Real case studies: $2000/month → 45 leads. From $500 AUD/month management. Free audit.",
  alternates: { canonical: "https://lucaseo.com/sem" },
};

const semFaqs = [
  { q: "How much does Google Ads cost?", a: "There's no fixed minimum. It depends on your industry, keywords and how much each customer is worth to you. We calculate the budget that makes sense before switching anything on. Some businesses start at $500/month, others need more. What matters is that every dollar spent has a measurable return." },
  { q: "When do I start seeing results with SEM campaigns?", a: "You can get traffic and conversions within the first 24-48 hours. Profitability and cost-per-lead stability improve with optimisation over the first few weeks. In 2-3 months the account is usually at its optimal performance." },
  { q: "Does Google Ads work for any business?", a: "It works especially well when there's active demand — people searching for what you sell. If your product or service gets searched on Google, Ads can put you in front of those people. For new products with no search demand, we combine with Meta Ads or TikTok Ads to create that demand." },
  { q: "What's the difference between running Google Ads myself vs with an agency?", a: "You can open an account and launch campaigns yourself. The problem is Google is designed for you to spend more, not sell more. An experienced Google Ads agency knows which structures, bids and targeting work for your case, saving you the cost of learning by trial and error with your own money." },
  { q: "Do you also run Meta Ads and TikTok Ads campaigns?", a: "Yes. We don't marry ourselves to one platform. We choose where to put your budget based on where your customer is and what kind of demand you want to generate. Google for capturing existing demand, Meta and TikTok for creating new demand and remarketing." },
  { q: "How can I request an audit of my campaigns?", a: "Contact us through the form or by email. We review your account, analyse what's working and what isn't, and propose a concrete action plan. No obligation, no fine print." },
];

export default function SemPage() {
  return (
    <>
      <ServiceNav locale="en" />
      <ServiceHero
        eyebrow="Paid ads · Google, Meta, TikTok"
        title="You’re spending money on ads."
        highlight="But is it actually working?"
        lead="While you read this, your ad budget is burning on Google Ads. Do you know exactly how much each customer costs you? Do you know your real ROI? At Lucaseo we do the opposite: we cut what doesn’t work and scale what does."
        cta1Text="Audit my ad budget"
        cta1Href="/#contact"
        cta2Text="See pricing"
        cta2Href="#pricing"
        withVideo={true}
      />

      <ProblemBlock
        title="It’s not Google Ads."
        muted="It’s how it’s being used."
        body="Google Ads works. 90% of businesses that use it properly generate positive ROI. The problem: most don’t use it properly."
        listTitle="Why most campaigns fail"
        items={[
          "Generic keywords, spending on clicks that don’t convert",
          "No conversion tracking, so nobody knows what’s working",
          "Weak ads with no clear offer",
          "No targeting, reaching people who aren’t customers",
        ]}
      />

      <BeforeAfter
        label="Case studies"
        title="Same budget,"
        muted="three times the results."
        sub="Two examples of what changes when the account is rebuilt around tracking and intent."
        cases={[
          { tag: "Restaurant", title: "Cost per lead cut by two thirds", before: "$2,000/month → 15 leads/month ($133 per lead)", after: "$2,000/month → 45 leads/month ($44 per lead)" },
          { tag: "Local service", title: "ROI transformed", before: "$1,500/month → 1.2x ROI", after: "$1,500/month → 4.5x ROI" },
        ]}
      />

      <div id="pricing">
        <PricingTiers
          title="How much"
          muted="does it cost?"
          sub="Management fee per month. Your ad budget is paid directly to the platform and isn’t included."
          tiers={[
            { name: "Standard Google Ads", price: "$500", unit: "AUD / month", extra: "+ your ad budget", note: "For small businesses with ad budgets of $500–2,000 AUD a month." },
            { name: "Advanced Google Ads", price: "$1,000", unit: "AUD / month", extra: "+ your ad budget", note: "For mid-size businesses, e-commerce and multiple campaigns." },
            { name: "Multi-platform", price: "$1,500", unit: "AUD / month", extra: "+ your ad budget", note: "Google, Meta and TikTok ads, managed together." },
          ]}
        />
      </div>

      <FaqSection topic="SEM and Google Ads" faqs={semFaqs} title="Frequently asked questions about SEM & Google Ads" />

      <ServiceAreaMap eyebrow="Service area · SEM & ads" title={<>Wherever you are on the <em>Gold Coast</em>, we&apos;ve got your ad spend covered.</>} />

      <div style={{ paddingTop: "4rem" }}>
        <FreeConsultationCta />
      </div>

      <BlogArticlesSection category="sem" title="SEM & ads articles" />

      <ServiceCta
        title="What if my budget is small?"
        body="Even better. Small budgets need perfect optimisation. That’s what we do: squeeze every dollar to bring the maximum return."
        locale="en"
      />
      <SiteFooter locale="en" />
    </>
  );
}
