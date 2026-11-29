import type { Metadata } from "next";
import ServiceNav from "../components/ServiceNav";
import SiteFooter from "../components/SiteFooter";
import ServiceCta from "../components/ServiceCta";
import FreeConsultationCta from "../components/FreeConsultationCta";
import BlogArticlesSection from "../components/BlogArticlesSection";
import ServiceAreaMap from "../components/ServiceAreaMap";
import FaqSection from "../components/FaqSection";
import ServiceHero from "../components/ServiceHero";
import { FeatureBento, PricingTiers, ProblemBlock } from "../components/kit/Blocks";

export const metadata: Metadata = {
  title: "Social Media Management Australia — Lucaseo | Social Strategy",
  description: "Complete social media management. Content, community management, Meta Ads. From $400 AUD/month. Real clients, visible results.",
  alternates: { canonical: "https://lucaseo.com/social-media" },
};

const socialFaqs = [
  { q: "What's included in social media management?", a: "Everything. Content strategy, post creation, community management in replies, Meta Ads advertising if you need it, analytics and reports. It's not just posting nice photos: it's turning followers into customers." },
  { q: "Which social networks do you manage?", a: "Instagram, TikTok, LinkedIn, Facebook, YouTube. We choose where your customer is and focus there. It doesn't make sense to be on 6 platforms if your people are only on 2." },
  { q: "Do you create content or use what I provide?", a: "Both. We can create original content, repurpose yours, or a mix. It depends on what you need and your budget." },
  { q: "What about TikTok and younger audiences?", a: "TikTok is the strongest channel today for growth if your audience is under 35. We know what works: trends, vertical format, authenticity. It's different to Instagram but profitable with the right strategy." },
  { q: "Can you help if I already have social accounts and want to improve them?", a: "Of course. We analyse what's working, what isn't, and design a new strategy to scale it. Sometimes small changes have a massive impact." },
  { q: "How do I hire social media management?", a: "We start with a call to understand your business, audience and goal. We put together a proposal, you approve, and we start. No long contracts; month to month." },
];

export default function SocialMediaPage() {
  return (
    <>
      <ServiceNav locale="en" />
      <ServiceHero
        eyebrow="Social media"
        title="Your social media is a sales channel."
        highlight="Or are you just posting photos?"
        lead="Instagram, TikTok, LinkedIn: that’s where your customers spend two to three hours a day. If you’re not there generating leads, your competitors are. Most small businesses abandon their socials halfway through, so there’s room for whoever does it properly."
        cta1Text="Get a free social media consult"
        cta1Href="/#contact"
        cta2Text="See plans"
        cta2Href="#pricing"
        withVideo={true}
      />

      <ProblemBlock
        title="Most businesses don’t know"
        muted="how to sell through social media."
        body="Instagram and TikTok are powerful. The problem: most people post without a strategy."
        listTitle="Why small business socials fail"
        items={[
          "Posting without a plan: no clear goal or audience",
          "Inconsistency: two months on, three months gone",
          "Not replying to comments and losing the connection",
          "Chasing vanity metrics instead of sales",
        ]}
      />

      <FeatureBento
        label="What we do"
        title="Social media"
        muted="that sells."
        sub="Four parts, run together so every post has a job."
        items={[
          { icon: "compass", meta: "Strategy", title: "A clear plan from day one", text: "We define your audience, your tone, which platforms to use and what type of content converts. No guesswork." },
          { icon: "camera", meta: "Content", title: "Content that generates leads", text: "Not just nice photos. Educational, entertaining content with a call to action. Every post is a sales opportunity." },
          { icon: "social", meta: "Community", title: "Replying to comments", text: "Every comment is a potential customer. We reply, build relationships and convert." },
          { icon: "ads", meta: "Advertising", title: "Optimised Meta ads", text: "If you need to accelerate, we run Meta and TikTok advertising with measurable ROI." },
        ]}
      />

      <div id="pricing">
        <PricingTiers
          title="How much"
          muted="does it cost?"
          sub="Monthly plans. Ad spend for paid social is billed by the platform."
          tiers={[
            { name: "Basic management", price: "$400", unit: "AUD / month", note: "One social network, 8 posts a month and replies." },
            { name: "Standard management", price: "$700", unit: "AUD / month", note: "Two or three networks, 20 posts a month, community management and reports." },
            { name: "Premium management", price: "$1,200", unit: "AUD / month", note: "Four networks, original content, Meta ads and strategy calls." },
          ]}
        />
      </div>

      <FaqSection topic="social media management" faqs={socialFaqs} title="Frequently asked questions about social media" />

      <ServiceAreaMap eyebrow="Service area · Social media" title={<>Wherever you are on the <em>Gold Coast</em>, we&apos;ve got your socials covered.</>} />

      <div style={{ paddingTop: "4rem" }}>
        <FreeConsultationCta />
      </div>

      <BlogArticlesSection category="social" title="Social media articles" />

      <ServiceCta
        title="Shall we talk about your strategy?"
        body="Tell us what you want to achieve with your social media. We do a no-obligation consult and propose a plan specific to your case."
        locale="en"
      />
      <SiteFooter locale="en" />
    </>
  );
}
