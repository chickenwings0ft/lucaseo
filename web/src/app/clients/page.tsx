import type { Metadata } from "next";
import Link from "next/link";
import ServiceNav from "../components/ServiceNav";
import ServiceCta from "../components/ServiceCta";
import SiteFooter from "../components/SiteFooter";
import CaseImage from "./CaseImage";
import { clients } from "@/lib/clientsData";

export const metadata: Metadata = {
  title: "Clients | Lucaseo — Our Work Speaks",
  description: "See the projects we've worked on. Real results for real businesses.",
  alternates: { canonical: "https://lucaseo.com/clients" },
};

export default function ClientsPage() {
  return (
    <>
      <ServiceNav locale="en" />
      <section className="k-hero k-hero--light">
        <div className="k-hero__frame" style={{ minHeight: "min(60svh, 560px)" }}>
          <span className="k-hero__label">Clients · {clients.length} projects</span>
          <h1>
            Our work
            <em>speaks for itself.</em>
          </h1>
          <div className="k-hero__row">
            <p className="k-hero__lead">Every project is a real case. We don’t show logos, we show what we’ve built.</p>
          </div>
        </div>
      </section>

      <section className="k-wrap k-section">
        <div className="cl-list">
          {clients.map((c, i) => (
            <Link href={`/clients/${c.slug}`} className={`cl-row k-reveal${i % 2 ? " cl-row--flip" : ""}`} key={c.slug}>
              <div className="cl-row__img">
                <CaseImage {...c.showcaseImages[0]} ratio="16/11" />
              </div>
              <div className="cl-row__body">
                <span className="cl-row__industry">{c.industry}</span>
                <h2>{c.name}</h2>
                <p>{c.tagline}</p>
                <div className="cl-row__foot">
                  <span className="k-tags">
                    {c.tags.map((t) => (
                      <span className="k-tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </span>
                  <span className="k-round" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="20" height="20"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <ServiceCta title="Want to be the next success story?" body="Tell us your situation. In less than 24h we’ll respond with a no-commitment diagnosis." locale="en" />
      <SiteFooter locale="en" />
      <style>{`
        .cl-list { display: flex; flex-direction: column; gap: 12px; }
        .cl-row { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 1rem; padding: 0.75rem; border-radius: var(--radius-2xl); background: var(--mist); color: var(--text); text-decoration: none; transition: background-color 250ms; }
        .cl-row--flip .cl-row__img { order: 2; }
        .cl-row__img { border-radius: 22px; overflow: hidden; }
        .cl-row__img > * { border-radius: 22px; transition: transform 700ms var(--ease-out); }
        .cl-row__body { display: flex; flex-direction: column; justify-content: center; padding: 2rem 2rem 1.5rem; }
        .cl-row__industry { font-size: 0.875rem; color: var(--muted); margin-bottom: 0.5rem; }
        .cl-row h2 { font-family: var(--font-display); font-weight: 700; font-variation-settings: "wdth" 108; font-size: clamp(2.5rem, 5vw, 4.25rem); line-height: 0.95; letter-spacing: -0.055em; margin-bottom: 1rem; }
        .cl-row p { font-size: 1.0625rem; line-height: 1.6; color: var(--muted); max-width: 40ch; }
        .cl-row__foot { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-top: 2rem; }
        @media (hover: hover) and (pointer: fine) {
          .cl-row:hover { background: var(--mist-deep); }
          .cl-row:hover .cl-row__img > * { transform: scale(1.03); }
          .cl-row:hover .k-round { transform: rotate(45deg); }
        }
        @media (max-width: 860px) {
          .cl-row { grid-template-columns: minmax(0, 1fr); }
          .cl-row--flip .cl-row__img { order: 0; }
          .cl-row__body { padding: 1rem 0.75rem 0.75rem; }
        }
      `}</style>
    </>
  );
}
