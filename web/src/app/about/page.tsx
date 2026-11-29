import type { Metadata } from "next";
import ServiceNav from "../components/ServiceNav";
import SiteFooter from "../components/SiteFooter";
import ServiceCta from "../components/ServiceCta";
import FreeConsultationCta from "../components/FreeConsultationCta";
import ServiceAreaMap from "../components/ServiceAreaMap";
import ServiceHero from "../components/ServiceHero";
import { Icon } from "../components/kit/Icons";

export const metadata: Metadata = {
  title: "About Lucas — Gold Coast SEO Specialist | Lucaseo",
  description: "I'm Lucas — Gold Coast's organic SEO specialist. I built Lucaseo to help local businesses rank on Google and get recommended by AI. Honest work, real results.",
  alternates: { canonical: "https://lucaseo.com/about" },
};

const chapters = [
  {
    title: "How I got here",
    items: [
      {
        h: "The breaking point",
        p: ["I thought: “This isn’t right. There has to be another way.” So I decided to build a different agency. One that doesn’t lie with metrics. Doesn’t bill for hours it didn’t work. Doesn’t disappear after the sale. Is honest."],
      },
      {
        h: "Why SEO + AI, not just web design",
        p: [
          "I started out building websites. Nice ones, functional ones, but just websites. Then I realised something: a beautiful website nobody can find is like a five-star restaurant in the middle of the desert.",
          "So I learned SEO. Ranking on Google. Driving organic traffic. That actually works.",
          "Then people started searching on ChatGPT, Claude and Perplexity, not just Google. So I learned to rank there too, and to use AI not as a replacement for the work but as an amplifier: doing in two weeks what used to take two months.",
        ],
      },
    ],
  },
  {
    title: "What I learned along the way",
    items: [
      { h: "Clients don’t need a corporate agency", p: ["We’re led to believe bigger means better. It’s not true. A 50-person agency where you get passed between five departments is slower than one person who knows exactly what they’re doing. My best clients tell me the same thing: “I don’t want to talk to ‘the team’. I want to talk to you.”"] },
      { h: "Most agencies still charge like it’s 2015", p: ["Fifteen years ago, building a website took weeks and cost thousands. Today, with AI, I can build a functional website in one to two weeks. What do other agencies do? Charge just as much. What do I do? Lower the price. Your business grows without going broke."] },
      { h: "AI changed the game. Others haven’t caught on yet.", p: ["Plenty of agencies see AI as a threat. I see it as a tool to work faster, deliver more value and charge less. But most haven’t adapted yet."] },
    ],
  },
];

const principles = [
  { icon: "users" as const, h: "Listen first, sell second", p: "I’m not going to call you with a rehearsed sales pitch. I’m going to ask questions. I listen first, then propose what you actually need." },
  { icon: "eye" as const, h: "Radical honesty", p: "If I think your idea won’t work, I’ll tell you, even if it costs me the sale. If your budget is small but your potential is big, I’ll propose a cheaper solution that works." },
  { icon: "chart" as const, h: "Results, not smoke and mirrors", p: "I care about three things: leads, conversions and ROI. Reports show exactly what’s working. If something isn’t, we fix it. If it is, we scale it." },
  { icon: "bolt" as const, h: "Fast replies", p: "I’ll get back to you within 24h. Sooner if it’s urgent. No radio silence after the sale." },
  { icon: "heart" as const, h: "Personal service", p: "When you contact Lucaseo, you’re talking to me. I handle everything, decide the strategy and look at the numbers." },
  { icon: "money" as const, h: "Fair pricing", p: "I charge what’s fair. If something isn’t worth it, I’ll tell you. If I can do it cheaper without cutting quality, I will." },
];

export default function AboutPage() {
  return (
    <>
      <ServiceNav locale="en" />
      <ServiceHero
        eyebrow="About me"
        title="I’m Lucas."
        highlight="I started Lucaseo because I was sick of watching agencies lie."
        lead="A few years back I was working as a freelancer. One day a client asked me why another agency was charging $5,000 for what I was doing for $500. Something clicked. I decided to build a different kind of agency."
        cta1Text="Let’s talk"
        cta1Href="/#contact"
        withVideo={true}
      />

      <section className="k-wrap k-section ab-intro">
        <p className="ab-drop">
          I grew up watching family run small businesses. They worked 12-hour days without understanding why their competitors sold more. Later I found out: their
          competitors were online, and they weren’t.
        </p>
        <blockquote className="ab-quote k-reveal">The internet changed the game. Nobody had explained that to them.</blockquote>
        <p className="k-lead">
          When I started in digital marketing, I saw the opportunity. But I also saw the problem: agencies charging $200 an hour for “strategy” that was really just
          sitting in a meeting without actually listening.
        </p>
      </section>

      {chapters.map((c) => (
        <section key={c.title} className="k-wrap k-section ab-chapter">
          <h2 className="k-h2 k-h2--sm ab-chapter__title">{c.title}</h2>
          <div className="ab-chapter__items">
            {c.items.map((it) => (
              <article key={it.h} className="ab-item k-reveal">
                <h3>{it.h}</h3>
                {it.p.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </article>
            ))}
          </div>
        </section>
      ))}

      <section className="k-band">
        <div className="k-wrap k-section k-on-dark">
          <div className="k-head">
            <div>
              <span className="k-label">How I work with you</span>
              <h2 className="k-h2">
                Six promises,
                <span>from the first call.</span>
              </h2>
            </div>
            <p>What working with Lucaseo looks like, in practice.</p>
          </div>
          <div className="k-grid k-grid--3">
            {principles.map((pr) => (
              <article key={pr.h} className="ab-principle k-reveal">
                <span className="k-icon">
                  <Icon name={pr.icon} />
                </span>
                <h3>{pr.h}</h3>
                <p>{pr.p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="k-wrap k-section">
        <div className="ab-honest">
          <div>
            <h2 className="k-h2">
              I’m not perfect.
              <span>But I am honest.</span>
            </h2>
            <p className="k-lead" style={{ marginTop: "1.5rem" }}>
              I’m someone who’s just getting started. I don’t have 20 years of experience (though I’ve been at this for several years now). I’m not a 50-person
              agency.
            </p>
            <p className="ab-bigline">
              It’s not a service. <span>It’s a partnership.</span>
            </p>
          </div>
          <div className="ab-lists">
            <div className="k-card k-card--brand">
              <h3>What I do have</h3>
              <ul className="k-checks">
                <li>Real results (30→147 customers in 3 months)</li>
                <li>A genuine drive to do it properly</li>
                <li>Pricing that makes sense</li>
                <li>Honest dealings</li>
              </ul>
            </div>
            <div className="k-card">
              <h3>What I don’t do</h3>
              <ul className="ab-nots">
                <li>Promise results I can’t guarantee</li>
                <li>Lock you into endless contracts</li>
                <li>Raise prices just because</li>
                <li>Disappear after the sale</li>
                <li>Pass you between five different people</li>
                <li>Bill for hours I didn’t work</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ServiceAreaMap />

      <div style={{ paddingTop: "4rem" }}>
        <FreeConsultationCta />
      </div>

      <ServiceCta title="Shall we start?" body="This isn’t a sales pitch. It’s a conversation. Let’s talk about your business, what you need, and how I can help." locale="en" />
      <SiteFooter locale="en" />

      <style>{`
        .ab-intro { max-width: 980px; }
        .ab-drop { font-family: var(--font-display); font-weight: 500; font-size: clamp(1.5rem, 2.8vw, 2.375rem); line-height: 1.2; letter-spacing: -0.035em; color: var(--text); }
        .ab-quote { margin: 3rem 0; padding: 2.5rem 0 2.5rem 2rem; border-left: 3px solid var(--brand); font-family: var(--font-display); font-weight: 700; font-variation-settings: "wdth" 108; font-size: clamp(2rem, 4.6vw, 3.75rem); line-height: 1; letter-spacing: -0.05em; color: var(--brand); }
        .ab-chapter { display: grid; grid-template-columns: minmax(0, 0.7fr) minmax(0, 1.3fr); gap: 2rem 4rem; border-top: 1px solid var(--border); padding-top: 4rem !important; }
        .ab-chapter__title { position: sticky; top: 96px; align-self: start; }
        .ab-chapter__items { display: flex; flex-direction: column; gap: 2.5rem; }
        .ab-item h3 { font-family: var(--font-display); font-weight: 600; font-size: 1.5rem; letter-spacing: -0.035em; margin-bottom: 0.75rem; }
        .ab-item p { font-size: 1.0625rem; line-height: 1.75; color: var(--muted); max-width: 62ch; }
        .ab-item p + p { margin-top: 0.875rem; }
        .ab-principle { border-radius: var(--radius-xl); padding: 1.75rem; background: rgba(255,255,255,0.06); box-shadow: inset 0 0 0 1px rgba(255,255,255,0.1); }
        .ab-principle .k-icon { background: rgba(255,255,255,0.1); color: #fff; }
        .ab-principle h3 { font-family: var(--font-display); font-weight: 600; font-size: 1.25rem; letter-spacing: -0.03em; margin-bottom: 0.5rem; }
        .ab-principle p { font-size: 0.9375rem; line-height: 1.6; color: rgba(255,255,255,0.7); }
        .ab-honest { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 3rem 4rem; align-items: start; }
        .ab-bigline { margin-top: 2.5rem; font-family: var(--font-display); font-weight: 600; font-size: clamp(1.5rem, 2.6vw, 2.125rem); letter-spacing: -0.04em; line-height: 1.1; }
        .ab-bigline span { color: var(--brand); }
        .ab-lists { display: flex; flex-direction: column; gap: 12px; }
        .ab-lists h3 { margin-bottom: 1.25rem !important; }
        .ab-nots { list-style: none; display: flex; flex-direction: column; gap: 0.75rem; }
        .ab-nots li { position: relative; padding-left: 1.875rem; font-size: 0.9375rem; line-height: 1.55; }
        .ab-nots li::before, .ab-nots li::after { content: ''; position: absolute; left: 4px; top: 0.7em; width: 11px; height: 1.75px; border-radius: 1px; background: #d64545; transform: rotate(45deg); }
        .ab-nots li::after { transform: rotate(-45deg); }
        @media (max-width: 900px) {
          .ab-chapter, .ab-honest { grid-template-columns: minmax(0, 1fr); }
          .ab-chapter__title { position: static; }
          .ab-quote { padding: 1.5rem 0 1.5rem 1.25rem; margin: 2rem 0; }
        }
      `}</style>
    </>
  );
}
