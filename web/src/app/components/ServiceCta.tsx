import Link from "next/link";
import type { Locale } from "@/lib/pages/types";

interface Props {
  title?: string;
  body?: string;
  locale?: Locale;
}

const i18n = {
  es: {
    eyebrow: "Empieza hoy",
    primary: "Cuéntanos qué necesitas",
    secondary: "Ver todos los servicios",
    bullets: ["Te respondemos en menos de 24h", "Primera conversación sin coste", "Sin compromisos ni contratos eternos"],
    ctaHref: "/es#contacto",
    homeHref: "/es",
    defaultTitle: "¿Tu negocio necesita más clientes?",
    defaultBody: "Cuéntanos qué tienes, dónde estás y qué quieres conseguir. Te diremos qué vemos y por dónde empezaríamos.",
  },
  en: {
    eyebrow: "Start today",
    primary: "I want more clients",
    secondary: "See all services",
    bullets: ["Response in less than 24h", "Free first consultation", "No long contracts"],
    ctaHref: "/#contact",
    homeHref: "/",
    defaultTitle: "Ready to get more clients?",
    defaultBody: "Tell us your situation. In less than 24h we'll respond with a no-commitment diagnosis.",
  },
};

export default function ServiceCta({ title, body, locale = "en" }: Props) {
  const t = i18n[locale];
  const heading = title ?? t.defaultTitle;
  const desc = body ?? t.defaultBody;
  const arrow = (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  return (
    <section className="scta">
      <style>{`
        .scta { padding: 0 12px 12px; }
        .scta__frame { position: relative; isolation: isolate; overflow: hidden; border-radius: 28px; min-height: min(72svh, 640px); display: grid; place-items: center; text-align: center; padding: 5rem 1.5rem; color: #fff;
          background: linear-gradient(180deg, rgba(7,26,61,0.35), rgba(7,26,61,0.9)), url(/hero-poster.jpg) center / cover; }
        .scta__in { max-width: 880px; }
        .scta__title { font-family: var(--font-display); font-weight: 600; font-size: clamp(2.25rem, 5.4vw, 4.75rem); line-height: 0.98; letter-spacing: -0.05em; margin-bottom: 1.25rem; text-wrap: balance; }
        .scta__body { font-size: 1.0625rem; color: rgba(255,255,255,0.75); line-height: 1.65; max-width: 52ch; margin: 0 auto 2.25rem; }
        .scta .k-actions { justify-content: center; }
        .scta__pills { list-style: none; display: flex; flex-wrap: wrap; justify-content: center; gap: 0.5rem; margin-top: 2.5rem; }
        .scta__pills li { display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.45rem 0.9rem; border-radius: 999px; font-size: 0.8125rem; color: rgba(255,255,255,0.85); background: rgba(255,255,255,0.1); box-shadow: inset 0 0 0 1px rgba(255,255,255,0.16); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }
        .scta__pills li::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: #4dff9a; }
        @media (max-width: 900px) { .scta { padding: 0 8px 8px; } .scta__frame { border-radius: 22px; } }
      `}</style>
      <div className="scta__frame">
        <div className="scta__in">
          <h2 className="scta__title">{heading}</h2>
          <p className="scta__body">{desc}</p>
          <div className="k-actions">
            <Link href={t.ctaHref} className="k-btn k-btn--light">
              {t.primary}
              <span className="k-btn__dot">{arrow}</span>
            </Link>
            <Link href={t.homeHref} className="k-btn k-btn--ghost" style={{ color: "#fff", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.4)" }}>
              {t.secondary}
            </Link>
          </div>
          <ul className="scta__pills">
            {t.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
