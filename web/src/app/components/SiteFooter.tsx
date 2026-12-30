import Link from "next/link";
import Image from "next/image";
import type { Locale } from "@/lib/pages/types";

const es = {
  services: "Servicios",
  links: [
    { href: "/seo", label: "SEO Orgánico" },
    { href: "/sem", label: "SEM & Ads" },
    { href: "/rrss", label: "Redes Sociales" },
    { href: "/web", label: "Creación Web" },
    { href: "/ia", label: "Inteligencia Artificial" },
  ],
  company: "Empresa",
  companyLinks: [
    { href: "/sobre-mi", label: "Sobre Lucas" },
    { href: "/clientes", label: "Clientes" },
  ],
  legal: "Legal",
  legalLinks: [
    { href: "/politica-privacidad", label: "Política de privacidad" },
    { href: "/aviso-legal", label: "Aviso legal" },
  ],
  rights: "Todos los derechos reservados.",
  tagline: "Marketing digital para negocios que quieren dejar de perseguir clientes.",
  sharkLine: "El océano es grande. Mejor aprender a nadar como un tiburón.",
  ctaTitle: "Hablemos",
  ctaQ: "¿Tienes un problema de marketing?",
  ctaAction: "Cuéntanos.",
  ctaLink: "Contacto",
  bigA: "¿Tienes un problema de marketing?",
  bigB: "Lo resolvemos juntos.",
  bigBtn: "Reserva una consulta gratis",
  extra: [] as { href: string; label: string }[],
  area: "Gold Coast & Northern NSW",
  top: "Volver arriba",
};

const en = {
  services: "Services",
  links: [
    { href: "/seo", label: "Organic SEO" },
    { href: "/sem", label: "SEM & Ads" },
    { href: "/social-media", label: "Social Media" },
    { href: "/web", label: "Web Design" },
    { href: "/ai", label: "Artificial Intelligence" },
  ],
  company: "Company",
  companyLinks: [
    { href: "/about", label: "About Lucas" },
    { href: "/clients", label: "Clients" },
    { href: "/blog", label: "Blog" },
  ],
  legal: "Legal",
  legalLinks: [
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/legal-notice", label: "Legal Notice" },
  ],
  rights: "All rights reserved.",
  tagline: "Digital marketing for businesses that want to stop chasing clients.",
  sharkLine: "The ocean is big. Better learn to swim like a shark.",
  ctaTitle: "Let's talk",
  ctaQ: "Got a marketing problem?",
  ctaAction: "Tell us.",
  ctaLink: "Contact",
  bigA: "Got a marketing problem?",
  bigB: "Let’s fix it together.",
  bigBtn: "Book a free consultation",
  extra: [
    { href: "/ai-automation-gold-coast", label: "AI Automation" },
    { href: "/restaurant-booking-system", label: "Restaurant Booking System" },
    { href: "/nfc-review-cards", label: "NFC Review Cards" },
  ],
  area: "Gold Coast & Northern NSW",
  top: "Back to top",
};

export default function SiteFooter({ locale = "en" }: { locale?: Locale }) {
  const t = locale === "en" ? en : es;
  const home = locale === "en" ? "/" : "/es";
  const contactHref = locale === "en" ? "/contact" : "#contact-popup";
  const arrow = (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  return (
    <>
      <style>{`
        .sft { padding: 0 12px 12px; background: #fff; }
        .sft__panel { position: relative; isolation: isolate; overflow: hidden; border-radius: 28px; background: var(--ink); color: #fff; }
        .sft__panel::before { content: ''; position: absolute; inset: 0; z-index: -1; background: radial-gradient(55% 70% at 90% 0%, rgba(61,123,255,0.3), transparent 70%), radial-gradient(40% 50% at 0% 40%, rgba(0,74,173,0.25), transparent 70%); }
        .sft__in { max-width: 1280px; margin: 0 auto; padding: 5rem 2.5rem 0; }
        .sft__big { display: flex; align-items: flex-end; justify-content: space-between; gap: 2rem 3rem; flex-wrap: wrap; padding-bottom: 4rem; border-bottom: 1px solid rgba(255,255,255,0.12); }
        .sft__big h2 { font-family: var(--font-display); font-weight: 600; font-size: clamp(2.25rem, 5vw, 4.5rem); line-height: 0.98; letter-spacing: -0.05em; max-width: 20ch; }
        .sft__big h2 span { display: block; color: rgba(255,255,255,0.42); }
        .sft__grid { display: grid; grid-template-columns: 1.5fr repeat(4, minmax(0, 1fr)); gap: 2.5rem; padding: 3.5rem 0; }
        .sft__brand p { font-size: 0.9375rem; line-height: 1.6; color: rgba(255,255,255,0.6); max-width: 30ch; margin-top: 1.25rem; }
        .sft__shark { font-family: var(--font-display); font-style: normal; font-weight: 500; font-size: 1.0625rem !important; letter-spacing: -0.02em; color: #fff !important; }
        .sft__col h3 { font-size: 0.8125rem; font-weight: 600; color: rgba(255,255,255,0.45); margin-bottom: 1rem; }
        .sft__col ul { list-style: none; display: flex; flex-direction: column; gap: 0.625rem; }
        .sft__col a, .sft__col p { color: rgba(255,255,255,0.82); text-decoration: none; font-size: 0.9375rem; line-height: 1.5; }
        .sft__col a { background: linear-gradient(currentColor, currentColor) 0 100% / 0% 1px no-repeat; transition: background-size 300ms var(--ease-out), color 200ms; }
        @media (hover: hover) and (pointer: fine) { .sft__col a:hover { color: #fff; background-size: 100% 1px; } }
        .sft__contact { display: inline-flex !important; align-items: center; gap: 0.375rem; color: #8fb4ff !important; font-weight: 600; margin-top: 0.75rem; }
        .sft__bar { display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; padding: 1.5rem 0; border-top: 1px solid rgba(255,255,255,0.12); font-size: 0.8125rem; color: rgba(255,255,255,0.45); }
        .sft__bar a { color: rgba(255,255,255,0.7); text-decoration: none; display: inline-flex; align-items: center; gap: 0.375rem; }
        .sft__bar a svg { transform: rotate(-45deg); }
        .sft__mark { font-family: var(--font-display); font-weight: 800; font-variation-settings: "wdth" 125; font-size: 20.5vw; line-height: 0.74; letter-spacing: -0.065em; text-align: center; height: 0.74em; overflow: hidden; color: transparent; background: linear-gradient(180deg, #ffffff 30%, rgba(255,255,255,0.15) 100%); -webkit-background-clip: text; background-clip: text; user-select: none; margin-top: 1rem; }
        @media (max-width: 960px) {
          .sft__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .sft__brand { grid-column: 1 / -1; }
        }
        @media (max-width: 640px) {
          .sft { padding: 0 8px 8px; }
          .sft__panel { border-radius: 22px; }
          .sft__in { padding: 3.5rem 1.25rem 0; }
          .sft__big { padding-bottom: 2.5rem; }
          .sft__grid { gap: 2rem 1.5rem; padding: 2.5rem 0; }
        }
      `}</style>
      <footer className="sft">
        <div className="sft__panel">
          <div className="sft__in">
            <div className="sft__big">
              <h2>
                {t.bigA}
                <span>{t.bigB}</span>
              </h2>
              <a href="https://calendly.com/lucaseo/30min?back=1" className="k-btn k-btn--light">
                {t.bigBtn}
                <span className="k-btn__dot">{arrow}</span>
              </a>
            </div>

            <div className="sft__grid">
              <div className="sft__brand">
                <Link href={home} aria-label="Lucaseo — home">
                  <Image src="/logo.png" alt="Lucaseo" width={40} height={40} style={{ width: "auto", height: 36, filter: "brightness(0) invert(1)" }} />
                </Link>
                <p>{t.tagline}</p>
                <p className="sft__shark">{t.sharkLine}</p>
              </div>
              <div className="sft__col">
                <h3>{t.services}</h3>
                <ul>
                  {[...t.links, ...t.extra].map((l) => (
                    <li key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="sft__col">
                <h3>{t.company}</h3>
                <ul>
                  {t.companyLinks.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="sft__col">
                <h3>{t.legal}</h3>
                <ul>
                  {t.legalLinks.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="sft__col">
                <h3>{t.ctaTitle}</h3>
                <p>{t.area}</p>
                <p>
                  <a href="mailto:hola@lucaseo.com">hola@lucaseo.com</a>
                </p>
                <Link href={contactHref} className="sft__contact">
                  {t.ctaLink} {arrow}
                </Link>
              </div>
            </div>

            <div className="sft__bar">
              <span>
                &copy; {new Date().getFullYear()} Lucaseo. {t.rights}
              </span>
              <a href="#top">
                {t.top} {arrow}
              </a>
            </div>
          </div>
          <div className="sft__mark" aria-hidden="true">
            lucaseo
          </div>
        </div>
      </footer>
    </>
  );
}
