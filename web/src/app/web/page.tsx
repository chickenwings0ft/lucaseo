import type { Metadata } from "next";
import ServiceNav from "../components/ServiceNav";
import SiteFooter from "../components/SiteFooter";
import ServiceCta from "../components/ServiceCta";
import FreeConsultationCta from "../components/FreeConsultationCta";
import ServiceAreaMap from "../components/ServiceAreaMap";
import FaqSection from "../components/FaqSection";
import ServiceHero from "../components/ServiceHero";
import { FeatureBento, StatPair } from "../components/kit/Blocks";
import { Icon } from "../components/kit/Icons";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Web Design & Development Australia — Lucaseo | Websites That Sell",
  description: "Professional web design and development. Fast websites, optimised for SEO and built to convert. From landing pages to e-commerce.",
  alternates: { canonical: "https://lucaseo.com/web" },
};

const webFaqs = [
  { q: "How much does a professional website cost?", a: "Depends on the type. A landing page from $1500 AUD. A corporate website between $3000-6000 AUD. An e-commerce between $5000-15000 AUD. We build tailored quotes, not generic templates dressed up as custom design." },
  { q: "How long does it take to be ready?", a: "Landing page: 1-2 weeks. Corporate website: 3-6 weeks. E-commerce: 4-8 weeks. It depends on complexity, but we don't skip phases: design → development → content → testing. Rushing is the enemy of quality." },
  { q: "Are they optimised for SEO?", a: "Always. Speed, URL structure, metadata, schema markup, responsive design, Core Web Vitals. A site built with SEO in mind from day one ranks faster than one fixed up afterwards." },
  { q: "Can I update the content myself?", a: "Yes, if we use a CMS. You edit text, images, pages without touching code. We'll show you how. Or we handle the maintenance for you." },
  { q: "What's the difference vs Wix or Squarespace?", a: "Performance, flexibility, technical SEO. Wix is useful for basic projects but has limitations. A professional website is built around your business, not around how the template works." },
  { q: "How do I request a quote?", a: "Contact us. Tell us what type of website you need and your goal. We send a detailed proposal: timeline, features, fixed price. No surprises." },
];

const types = [
  { icon: "target" as const, name: "Landing page", best: "Ads, campaigns and launches", text: "One goal. One message. One action." },
  { icon: "layers" as const, name: "Corporate website", best: "Building trust before contact", text: "Services, case studies, team, value proposition." },
  { icon: "cart" as const, name: "E-commerce", best: "Online sales", text: "A store that sells, not just a catalogue." },
  { icon: "edit" as const, name: "Website with CMS", best: "Editable content", text: "You update your website without relying on a developer." },
];

export default function WebPage() {
  return (
    <>
      <ServiceNav locale="en" />
      <ServiceHero
        eyebrow="Web design"
        title="Your website shouldn’t explain who you are."
        highlight="It should make someone want to work with you."
        lead="A good website does three things fast: it understands you, it convinces you, and it moves you to act. That’s why we don’t start with design. We start with thinking about how your business actually sells."
        cta1Text="I want a website that sells"
        cta1Href="/#contact"
        cta2Text="See client work"
        cta2Href="/clients"
        withVideo={true}
      />

      <section className="k-wrap k-section">
        <div className="wp-problem">
          <div>
            <span className="k-label">The problem</span>
            <h2 className="k-h2">
              A pretty website that doesn’t convert
              <span>is still an expensive website.</span>
            </h2>
            <p className="k-lead" style={{ marginTop: "1.5rem" }}>
              There are visually stunning websites where nobody knows what to do next. Endless menus. Corporate copy. Vague buttons. A homepage that reads like a
              boardroom deck. We do things differently.
            </p>
          </div>
          <div className="wp-device k-reveal">
            <Image src="/mockup-seo.png" alt="A fast mobile website showing in Google results" width={1024} height={1536} sizes="(min-width: 900px) 30vw, 70vw" />
          </div>
        </div>
        <div style={{ marginTop: "3rem" }}>
          <StatPair
            items={[
              { value: "3s", title: "Speed: three seconds, max", text: "53% of visitors leave if it takes longer. We build sites that load fast on mobile.", tone: "dark" },
              { value: "+40%", title: "Conversion: average improvement", text: "With architecture and copy built to sell, not just exist.", tone: "brand" },
            ]}
          />
        </div>
      </section>

      <FeatureBento
        label="What we build"
        title="A website built"
        muted="to do business."
        sub="Six things every site we launch gets, whatever its size."
        items={[
          { icon: "design", title: "UX/UI design", text: "So people understand quickly and browse without overthinking." },
          { icon: "speed", title: "Performance", text: "A slow website is an elegant way to lose customers." },
          { icon: "search", title: "SEO-first", text: "Structure built for Google from the very start." },
          { icon: "mobile", title: "Mobile-first", text: "Your customer is probably visiting from their phone." },
          { icon: "lock", title: "Security", text: "Good code, good practices, a solid foundation." },
          { icon: "chart", title: "Conversion", text: "Every page has a purpose and a goal." },
        ]}
      />

      <section className="k-band">
        <div className="k-wrap k-section k-on-dark">
          <div className="k-head">
            <div>
              <span className="k-label">Types of website</span>
              <h2 className="k-h2">
                Not every website
                <span>needs the same thing.</span>
              </h2>
            </div>
            <p>Tell us the goal and we’ll recommend the smallest site that reaches it.</p>
          </div>
          <div className="wp-types">
            {types.map((t) => (
              <article key={t.name} className="wp-type k-reveal">
                <span className="k-icon">
                  <Icon name={t.icon} />
                </span>
                <h3>{t.name}</h3>
                <p>{t.text}</p>
                <span className="wp-type__best">Best for: {t.best}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FaqSection topic="web design and development" faqs={webFaqs} title="Frequently asked questions about web design" />

      <ServiceAreaMap eyebrow="Service area · Web design" title={<>Wherever you are on the <em>Gold Coast</em>, we&apos;ve got your website covered.</>} />

      <div style={{ paddingTop: "4rem" }}>
        <FreeConsultationCta />
      </div>

      <ServiceCta title="Does your website represent the business you have today?" body="If the answer is ‘kind of’, we’ve got work to do." locale="en" />
      <SiteFooter locale="en" />
      <style>{`
        .wp-problem { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 0.8fr); gap: 3rem; align-items: center; }
        .wp-device { position: relative; aspect-ratio: 4 / 4.2; border-radius: var(--radius-2xl); overflow: hidden; background: radial-gradient(90% 90% at 50% 100%, #2f6bff, var(--brand) 45%, var(--ink)); }
        .wp-device img { position: absolute; left: 50%; bottom: -38%; width: 62%; height: auto; transform: translateX(-50%) rotate(-6deg); }
        .wp-types { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
        .wp-type { display: flex; flex-direction: column; border-radius: var(--radius-xl); padding: 1.75rem; background: rgba(255,255,255,0.06); box-shadow: inset 0 0 0 1px rgba(255,255,255,0.1); transition: background-color 250ms; }
        .wp-type .k-icon { background: rgba(255,255,255,0.1); color: #fff; }
        .wp-type h3 { font-family: var(--font-display); font-weight: 600; font-size: 1.375rem; letter-spacing: -0.03em; margin-bottom: 0.5rem; }
        .wp-type p { font-size: 0.9375rem; line-height: 1.6; color: rgba(255,255,255,0.7); margin-bottom: 1.75rem; }
        .wp-type__best { margin-top: auto; align-self: flex-start; font-size: 0.75rem; font-weight: 600; padding: 0.4rem 0.75rem; border-radius: 10px; line-height: 1.4; background: #fff; color: var(--brand); }
        @media (hover: hover) and (pointer: fine) { .wp-type:hover { background: rgba(255,255,255,0.1); } }
        @media (max-width: 1080px) { .wp-types { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 900px) { .wp-problem { grid-template-columns: minmax(0, 1fr); } .wp-device { aspect-ratio: 16 / 11; } .wp-device img { width: 42%; bottom: -60%; } }
        @media (max-width: 560px) { .wp-types { grid-template-columns: minmax(0, 1fr); } }
      `}</style>
    </>
  );
}
