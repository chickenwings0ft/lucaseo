import type { Metadata } from "next";
import Link from "next/link";
import ServiceNav from "../components/ServiceNav";
import SiteFooter from "../components/SiteFooter";
import ServiceCta from "../components/ServiceCta";
import FreeConsultationCta from "../components/FreeConsultationCta";
import BlogArticlesSection from "../components/BlogArticlesSection";
import ServiceAreaMap from "../components/ServiceAreaMap";
import FaqSection from "../components/FaqSection";
import ServiceHero from "../components/ServiceHero";
import { BeforeAfter, ChipCloud, ProblemBlock } from "../components/kit/Blocks";

export const metadata: Metadata = {
  title: "AI Automation Australia — Lucaseo | Work Less, Close More",
  description: "We automate repetitive processes with AI. CRM, leads, emails, customer service on autopilot. Integrates with the tools you already use.",
  alternates: { canonical: "https://lucaseo.com/ai" },
};

const aiFaqs = [
  { q: "What processes can I automate with AI?", a: "Lead response, sales follow-up, chatbots, email classification, reporting, lead scoring, automated WhatsApp and any repetitive task. AI takes away what your team shouldn't be doing manually." },
  { q: "Do I need technical knowledge?", a: "No. We handle everything: development, integration, setup. You get a working system connected to your tools: CRM, email, WhatsApp. AI for business needs to be easy to use." },
  { q: "How much does an AI chatbot cost?", a: "Depends on complexity. A basic chatbot doesn't cost the same as an assistant connected to your CRM. We do fixed-price proposals, no surprises." },
  { q: "Does it replace people on my team?", a: "No. It automates repetitive tasks: answering FAQs, qualifying leads, sending follow-ups. Your team focuses on closing sales and solving the complex stuff." },
  { q: "Does it integrate with HubSpot, Slack, WhatsApp?", a: "Yes. We use APIs and native integrations to connect AI with your CRM, email, WhatsApp Business, Slack. You don't change what you have; we connect everything." },
  { q: "How do I get started?", a: "Tell us what processes take up most of your time. We analyse and propose what to automate first so you see results quickly. No technical jargon." },
];

export default function AiPage() {
  return (
    <>
      <ServiceNav locale="en" />
      <ServiceHero
        eyebrow="AI & automation"
        title="Your team shouldn’t spend the day doing things"
        highlight="a machine can do in seconds."
        lead="Answering the same questions. Copying data. Updating the CRM. Chasing leads. Reminders. Reports. Sorting emails. That doesn’t need more hours. It needs a better system."
        cta1Text="I want to automate my business"
        cta1Href="/#contact"
        cta2Text="AI automation on the Gold Coast"
        cta2Href="/ai-automation-gold-coast"
        withVideo={true}
      />

      <ProblemBlock
        label="The idea"
        title="AI isn’t here to take your work away."
        muted="It’s here to take away the work you never wanted to do."
        body="We combine AI with automation, CRM and the tools you already use to build systems that keep running even when your team is busy. Or on holiday."
        listTitle="What we automate"
        items={[
          "Lead response and automatic qualification",
          "Sales follow-up and reminders",
          "Smart chatbots for web and WhatsApp",
          "Email classification and automatic reporting",
        ]}
        footnote={
          <>
            Based on the Gold Coast? See the full breakdown of <Link href="/ai-automation-gold-coast">AI automation for Gold Coast businesses</Link>.
          </>
        }
      />

      <BeforeAfter
        label="Real case studies"
        title="How AI"
        muted="frees up time."
        cases={[
          { tag: "Clinic", title: "Bookings without the admin", before: "20 minutes of manual work per request", after: "AI collects the details, qualifies, books and sends the confirmation" },
          { tag: "E-commerce", title: "Cart recovery", before: "Abandoned carts that just disappear", after: "Recovery automation with no manual work" },
        ]}
      />

      <ChipCloud
        label="Integration"
        title="We connect with"
        muted="what you already use."
        sub="No need to change your tools. The automation sits on top of them."
        items={["HubSpot", "Pipedrive", "ActiveCampaign", "WhatsApp Business", "Notion", "Airtable", "Google Sheets", "Slack", "OpenAI", "Zapier", "Make", "n8n"]}
      />

      <FaqSection topic="AI and automation" faqs={aiFaqs} title="Frequently asked questions about AI automation" />

      <ServiceAreaMap eyebrow="Service area · AI automation" title={<>Wherever you are on the <em>Gold Coast</em>, we&apos;ve got your automation covered.</>} />

      <div style={{ paddingTop: "4rem" }}>
        <FreeConsultationCta />
      </div>

      <BlogArticlesSection category="ai" title="AI articles" />

      <ServiceCta title="How many hours does your team lose to repetitive tasks?" body="AI can free up those hours. We start with a free analysis." locale="en" />
      <SiteFooter locale="en" />
    </>
  );
}
