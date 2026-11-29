import { KBtn } from "./kit/Icons";

/** Free on-site visit offer, designed as a ticket: offer on the left, perforated stub with the price on the right. */
export default function FreeConsultationCta() {
  return (
    <section className="k-wrap k-section--tight">
      <style>{`
        .tkt { display: grid; grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr); filter: drop-shadow(0 30px 60px rgba(7,26,61,0.12)); }
        .tkt__main, .tkt__stub { position: relative; padding: 2.75rem; }
        .tkt__main { background: var(--ink); color: #fff; border-radius: 28px 0 0 28px;
          -webkit-mask: radial-gradient(circle 16px at 100% 0, transparent 15.5px, #000 16px) top / 100% 51% no-repeat, radial-gradient(circle 16px at 100% 100%, transparent 15.5px, #000 16px) bottom / 100% 51% no-repeat;
          mask: radial-gradient(circle 16px at 100% 0, transparent 15.5px, #000 16px) top / 100% 51% no-repeat, radial-gradient(circle 16px at 100% 100%, transparent 15.5px, #000 16px) bottom / 100% 51% no-repeat; }
        .tkt__main::before { content: ''; position: absolute; inset: 0; border-radius: inherit; background: radial-gradient(70% 90% at 0% 0%, rgba(61,123,255,0.35), transparent 70%); pointer-events: none; }
        .tkt__stub { background: #fff; border-radius: 0 28px 28px 0; display: flex; flex-direction: column; justify-content: space-between; gap: 2rem;
          background-image: linear-gradient(var(--border) 50%, transparent 0); background-size: 1.5px 14px; background-repeat: repeat-y; background-position: 0 0;
          -webkit-mask: radial-gradient(circle 16px at 0 0, transparent 15.5px, #000 16px) top / 100% 51% no-repeat, radial-gradient(circle 16px at 0 100%, transparent 15.5px, #000 16px) bottom / 100% 51% no-repeat;
          mask: radial-gradient(circle 16px at 0 0, transparent 15.5px, #000 16px) top / 100% 51% no-repeat, radial-gradient(circle 16px at 0 100%, transparent 15.5px, #000 16px) bottom / 100% 51% no-repeat; }
        .tkt h2 { position: relative; font-family: var(--font-display); font-weight: 600; font-size: clamp(1.75rem, 3.2vw, 2.75rem); line-height: 1.02; letter-spacing: -0.045em; margin-bottom: 1rem; max-width: 18ch; }
        .tkt h2 span { display: block; color: rgba(255,255,255,0.45); }
        .tkt__body { position: relative; color: rgba(255,255,255,0.74); font-size: 0.9375rem; line-height: 1.65; max-width: 52ch; margin-bottom: 1.75rem; }
        .tkt__main .k-checks { position: relative; }
        .tkt__main .k-checks li { color: rgba(255,255,255,0.88); }
        .tkt__price { font-family: var(--font-display); font-weight: 700; font-variation-settings: "wdth" 115; font-size: clamp(4rem, 8vw, 6.5rem); line-height: 0.85; letter-spacing: -0.07em; color: var(--text); }
        .tkt__price small { font-size: 1rem; font-weight: 500; letter-spacing: 0; color: var(--muted); font-variation-settings: "wdth" 100; margin-left: 0.25rem; }
        .tkt__sub { font-size: 0.875rem; color: var(--muted); margin-top: 0.75rem; line-height: 1.5; }
        .tkt__note { font-size: 0.75rem; color: var(--muted); margin-top: 0.875rem; }
        @media (max-width: 820px) {
          .tkt { grid-template-columns: minmax(0, 1fr); }
          .tkt__main, .tkt__stub { padding: 2rem 1.5rem; }
          .tkt__main { border-radius: 24px 24px 0 0;
            -webkit-mask: radial-gradient(circle 16px at 0 100%, transparent 15.5px, #000 16px) left / 51% 100% no-repeat, radial-gradient(circle 16px at 100% 100%, transparent 15.5px, #000 16px) right / 51% 100% no-repeat;
            mask: radial-gradient(circle 16px at 0 100%, transparent 15.5px, #000 16px) left / 51% 100% no-repeat, radial-gradient(circle 16px at 100% 100%, transparent 15.5px, #000 16px) right / 51% 100% no-repeat; }
          .tkt__stub { border-radius: 0 0 24px 24px; background-image: linear-gradient(90deg, var(--border) 50%, transparent 0); background-size: 14px 1.5px; background-repeat: repeat-x;
            -webkit-mask: radial-gradient(circle 16px at 0 0, transparent 15.5px, #000 16px) left / 51% 100% no-repeat, radial-gradient(circle 16px at 100% 0, transparent 15.5px, #000 16px) right / 51% 100% no-repeat;
            mask: radial-gradient(circle 16px at 0 0, transparent 15.5px, #000 16px) left / 51% 100% no-repeat, radial-gradient(circle 16px at 100% 0, transparent 15.5px, #000 16px) right / 51% 100% no-repeat; }
        }
      `}</style>
      <div className="tkt k-reveal">
        <div className="tkt__main">
          <h2>
            A free on-site visit
            <span>from the person doing the work.</span>
          </h2>
          <p className="tkt__body">
            No generic advice over email. I come to your business, walk through your website, your current marketing and your goals, then tell you exactly where
            you’re losing customers and what to fix first.
          </p>
          <ul className="k-checks">
            <li>A real audit of your website, SEO and ads, not a sales script</li>
            <li>A clear list of what’s costing you customers right now</li>
            <li>A straight answer on whether I can actually help</li>
          </ul>
        </div>
        <div className="tkt__stub">
          <div>
            <div className="tkt__price">
              $0<small>/ visit</small>
            </div>
            <p className="tkt__sub">At your business, on the Gold Coast or in Northern NSW.</p>
          </div>
          <div>
            <KBtn href="/#contact">Claim my free visit</KBtn>
            <p className="tkt__note">No card required. No obligation.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
