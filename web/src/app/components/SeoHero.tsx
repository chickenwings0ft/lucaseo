import Image from "next/image";
import PrefillQuoteButton from "./PrefillQuoteButton";

interface Props {
  badge: string;
  h1: React.ReactNode;
  lead: string;
  ctaLabel?: string;
  ctaMessage?: string;
}

export default function SeoHero({ badge, h1, lead, ctaLabel = "Get your free SEO audit", ctaMessage = "" }: Props) {
  return (
    <section className="sh">
      <style>{`
        .sh { padding: calc(var(--nav-height) + 12px) 12px 0; }
        .sh__frame { position: relative; isolation: isolate; overflow: hidden; border-radius: 28px; min-height: min(88svh, 820px); background: var(--ink); color: #fff; display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr); align-items: center; gap: 2rem; padding: 3rem 0 0 2.5rem; }
        .sh__frame::before { content: ''; position: absolute; inset: 0; z-index: -1; background: radial-gradient(60% 80% at 85% 70%, rgba(61,123,255,0.55), transparent 70%), radial-gradient(40% 50% at 0% 0%, rgba(0,74,173,0.35), transparent 70%); }
        .sh__frame::after { content: ''; position: absolute; inset: 0; z-index: -1; background-image: linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px); background-size: 56px 56px; mask-image: radial-gradient(70% 70% at 70% 50%, #000, transparent); -webkit-mask-image: radial-gradient(70% 70% at 70% 50%, #000, transparent); }
        .sh__copy { padding-bottom: 3rem; animation: k-rise 900ms var(--ease-out) both; }
        .sh__copy h1 { font-family: var(--font-display); font-weight: 700; font-variation-settings: "wdth" 106; font-size: clamp(2.375rem, 5.4vw, 5rem); line-height: 0.98; letter-spacing: -0.05em; margin: 1.75rem 0 1.5rem; text-wrap: balance; }
        .sh__copy h1 em { font-style: normal; color: #8fb4ff; }
        .sh__lead { font-size: 1.0625rem; line-height: 1.65; color: rgba(255,255,255,0.74); max-width: 52ch; margin-bottom: 2rem; }
        .sh__btn { display: inline-flex; align-items: center; gap: 0.875rem; height: 52px; padding: 0 0.375rem 0 1.375rem; border: 0; border-radius: 999px; background: #fff; color: var(--ink); font-family: var(--font-body); font-weight: 600; font-size: 0.9375rem; cursor: pointer; transition: transform 160ms var(--ease-out), box-shadow 250ms; }
        .sh__btn-dot { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--brand); color: #fff; transition: transform 300ms var(--ease-out); }
        .sh__btn:active { transform: scale(0.97); }
        @media (hover: hover) and (pointer: fine) { .sh__btn:hover { box-shadow: 0 12px 30px rgba(0,0,0,0.3); } .sh__btn:hover .sh__btn-dot { transform: rotate(45deg); } }
        .sh__phone { position: relative; align-self: end; display: flex; justify-content: center; height: 100%; }
        .sh__phone img { width: min(100%, 420px); height: auto; margin-bottom: -16%; transform: rotate(-6deg); filter: drop-shadow(0 40px 60px rgba(0,0,0,0.45)); animation: sh-in 1100ms 150ms var(--ease-out) both; }
        @keyframes sh-in { from { opacity: 0; transform: translateY(60px) rotate(-2deg); } to { opacity: 1; transform: rotate(-6deg); } }
        @media (max-width: 900px) {
          .sh { padding: calc(var(--nav-height) + 8px) 8px 0; }
          .sh__frame { grid-template-columns: minmax(0, 1fr); border-radius: 22px; padding: 1.5rem 1.25rem 0; min-height: 0; gap: 0; }
          .sh__copy { padding-bottom: 1rem; }
          .sh__phone { height: 300px; overflow: hidden; }
          .sh__phone img { width: 62%; margin-bottom: 0; align-self: flex-start; }
        }
        @media (prefers-reduced-motion: reduce) { .sh__copy, .sh__phone img { animation: none; } }
      `}</style>
      <div className="sh__frame">
        <div className="sh__copy">
          <span className="k-hero__label">{badge}</span>
          <h1>{h1}</h1>
          <p className="sh__lead">{lead}</p>
          <PrefillQuoteButton message={ctaMessage} className="sh__btn">
            {ctaLabel}
            <span className="sh__btn-dot" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </PrefillQuoteButton>
        </div>
        <div className="sh__phone">
          <Image
            src="/mockup-seo.png"
            alt="Google AI Overview recommending Lucaseo — Gold Coast SEO specialist"
            title="Google recommends Lucaseo for digital marketing in Australia"
            width={440}
            height={660}
            priority
          />
        </div>
      </div>
    </section>
  );
}
