import HeroVideo from "./HeroVideo";
import { KBtn } from "./kit/Icons";

interface ServiceHeroProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  lead: string;
  cta1Text: string;
  cta1Href: string;
  cta2Text?: string;
  cta2Href?: string;
  /** Ocean video behind the hero (default). Set false for the light variant. */
  withVideo?: boolean;
  /** Optional visual shown on the right of the headline (desktop) — e.g. a product mockup. */
  aside?: React.ReactNode;
}

/** Inner-page hero: rounded inset frame, two-tone headline, lead and actions on a hairline row. */
export default function ServiceHero({ eyebrow, title, highlight, lead, cta1Text, cta1Href, cta2Text, cta2Href, withVideo = true, aside }: ServiceHeroProps) {
  return (
    <section className={`k-hero${withVideo ? "" : " k-hero--light"}`}>
      <style>{`
        .k-hero__top { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: end; gap: 2rem; }
        .k-hero__aside { width: min(30vw, 380px); margin-bottom: -0.5rem; animation: k-rise 1000ms 250ms var(--ease-out) both; }
        @media (max-width: 900px) { .k-hero__top { grid-template-columns: minmax(0, 1fr); } .k-hero__aside { display: none; } }
      `}</style>
      <div className="k-hero__frame">
        {withVideo && <HeroVideo className="k-hero__media" src="/hero-video.mp4" poster="/hero-poster.jpg" />}
        <span className="k-hero__label">{eyebrow}</span>
        <div className="k-hero__top">
          <h1>
            {title}
            {highlight && <em> {highlight}</em>}
          </h1>
          {aside && <div className="k-hero__aside">{aside}</div>}
        </div>
        <div className="k-hero__row">
          <p className="k-hero__lead">{lead}</p>
          <div className="k-actions">
            <KBtn href={cta1Href} variant={withVideo ? "light" : undefined}>
              {cta1Text}
            </KBtn>
            {cta2Text && cta2Href && (
              <a href={cta2Href} className="k-btn k-btn--ghost" style={withVideo ? { color: "#fff", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.4)" } : undefined}>
                {cta2Text}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
