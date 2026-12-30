"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import type { Locale } from "@/lib/pages/types";
import PrefillQuoteButton from "./PrefillQuoteButton";

const esLinks = [
  { href: "/sobre-mi", label: "Sobre Mí" },
  { href: "/seo", label: "SEO" },
  { href: "/sem", label: "SEM" },
  { href: "/rrss", label: "RRSS" },
  { href: "/web", label: "Web" },
  { href: "/ia", label: "IA" },
];

const enLinks = [
  { href: "/seo", label: "SEO" },
  { href: "/sem", label: "Ads" },
  { href: "/social-media", label: "Social" },
  { href: "/web", label: "Web" },
  { href: "/ai", label: "AI" },
  { href: "/blog", label: "Blog" },
];

const enMobileExtra = [
  { href: "/ai-automation-gold-coast", label: "AI automation" },
  { href: "/restaurant-booking-system", label: "Restaurant bookings" },
  { href: "/nfc-review-cards", label: "NFC review cards" },
  { href: "/clients", label: "Clients" },
  { href: "/about", label: "About Lucas" },
];

export default function ServiceNav({ locale = "en" }: { locale?: Locale }) {
  const pathname = usePathname();
  const links = locale === "en" ? enLinks : esLinks;
  const home = locale === "en" ? "/" : "/es";
  const ctaLabel = locale === "en" ? "Let's talk" : "Hablemos";
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close the mobile menu after navigating.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Hide on scroll down, reveal on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        if (Math.abs(y - last) > 6) {
          setHidden(y > last && y > 240);
          last = y;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const mobileLinks = locale === "en" ? [...links, ...enMobileExtra] : links;

  return (
    <>
      <style>{`
        .snav {
          position: fixed; z-index: 100; top: 10px; left: 50%;
          width: min(1280px, calc(100% - 24px)); height: 56px;
          display: flex; align-items: center; justify-content: space-between; gap: 1rem;
          padding: 0 0.4375rem 0 1rem; border-radius: 999px;
          background: rgba(255,255,255,0.72);
          -webkit-backdrop-filter: saturate(180%) blur(20px); backdrop-filter: saturate(180%) blur(20px);
          box-shadow: inset 0 0 0 1px rgba(7,26,61,0.07);
          transform: translate(-50%, 0);
          transition: transform 420ms var(--ease-out), box-shadow 300ms, background-color 300ms;
        }
        .snav--scrolled { background: rgba(255,255,255,0.86); box-shadow: inset 0 0 0 1px rgba(7,26,61,0.07), 0 10px 40px rgba(7,26,61,0.08); }
        .snav--hidden { transform: translate(-50%, calc(-100% - 20px)); }
        .snav--open { background: transparent; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; }
        .snav--open .snav__logo img { filter: brightness(0) invert(1); }
        .snav--open .snav__burger { background: #fff; }
        .snav--open .snav__burger span { background: var(--ink); }
        .snav__logo { display: flex; align-items: center; flex-shrink: 0; }
        .snav__links { list-style: none; display: flex; align-items: center; gap: 0.125rem; margin: 0; padding: 0; position: absolute; left: 50%; transform: translateX(-50%); }
        .snav__link { display: inline-flex; align-items: center; height: 36px; padding: 0 0.875rem; border-radius: 999px; color: var(--muted); text-decoration: none; font-size: 0.875rem; font-weight: 500; transition: color 180ms, background-color 180ms; }
        .snav__link--active { color: var(--text); background: var(--mist); }
        @media (hover: hover) and (pointer: fine) { .snav__link:hover { color: var(--text); background: rgba(238,242,248,0.8); } }
        .snav__cta { display: inline-flex; align-items: center; gap: 0.625rem; height: 42px; padding: 0 0.3125rem 0 1.125rem; border: 0; border-radius: 999px; background: var(--ink); color: #fff; font-family: var(--font-body); font-size: 0.875rem; font-weight: 600; cursor: pointer; transition: transform 160ms var(--ease-out), box-shadow 250ms; }
        .snav__cta-dot { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: var(--brand); transition: transform 300ms var(--ease-out); }
        .snav__cta:active { transform: scale(0.96); }
        @media (hover: hover) and (pointer: fine) { .snav__cta:hover { box-shadow: 0 10px 24px rgba(7,26,61,0.2); } .snav__cta:hover .snav__cta-dot { transform: rotate(45deg); } }
        .snav__burger { display: none; position: relative; width: 44px; height: 44px; border: 0; border-radius: 50%; background: var(--ink); cursor: pointer; }
        .snav__burger span { position: absolute; left: 14px; right: 14px; height: 1.75px; border-radius: 2px; background: #fff; transition: transform 300ms var(--ease-out), opacity 200ms; }
        .snav__burger span:nth-child(1) { top: 17px; }
        .snav__burger span:nth-child(2) { top: 25px; }
        .snav__burger--open span:nth-child(1) { transform: translateY(4px) rotate(45deg); }
        .snav__burger--open span:nth-child(2) { transform: translateY(-4px) rotate(-45deg); }

        .smenu { position: fixed; inset: 0; z-index: 99; display: flex; flex-direction: column; justify-content: space-between; padding: 88px 1.25rem calc(1.5rem + env(safe-area-inset-bottom)); background: var(--ink); color: #fff; overflow-y: auto;
          clip-path: circle(0% at calc(100% - 40px) 38px); visibility: hidden;
          transition: clip-path 600ms var(--ease-in-out), visibility 0s linear 600ms; }
        .smenu--open { clip-path: circle(150% at calc(100% - 40px) 38px); visibility: visible; transition: clip-path 650ms var(--ease-in-out), visibility 0s; }
        .smenu__list { list-style: none; margin: 0; padding: 0; }
        .smenu__list li { border-bottom: 1px solid rgba(255,255,255,0.1); opacity: 0; transform: translateY(16px); transition: opacity 300ms, transform 500ms var(--ease-out); }
        .smenu--open .smenu__list li { opacity: 1; transform: none; transition-delay: calc(180ms + var(--i) * 45ms); }
        .smenu__link { display: flex; align-items: center; justify-content: space-between; padding: 0.75rem 0; color: #fff; text-decoration: none; font-family: var(--font-display); font-weight: 600; font-size: clamp(1.5rem, 6.4vw, 2.25rem); letter-spacing: -0.04em; }
        .smenu__link--active { color: #8fb4ff; }
        .smenu__link svg { opacity: 0.4; }
        .smenu__foot { display: flex; flex-direction: column; gap: 1rem; padding-top: 2rem; opacity: 0; transition: opacity 400ms; }
        .smenu--open .smenu__foot { opacity: 1; transition-delay: 500ms; }
        .smenu__cta { display: flex; align-items: center; justify-content: space-between; width: 100%; height: 56px; padding: 0 0.375rem 0 1.5rem; border: 0; border-radius: 999px; background: #fff; color: var(--ink); font-family: var(--font-body); font-size: 1rem; font-weight: 600; cursor: pointer; }
        .smenu__cta .snav__cta-dot { width: 44px; height: 44px; color: #fff; }
        .smenu__mail { color: rgba(255,255,255,0.6); font-size: 0.875rem; text-decoration: none; text-align: center; }

        @media (max-width: 960px) {
          .snav { height: 56px; }
          .snav__links, .snav__cta { display: none; }
          .snav__burger { display: block; }
        }
        @media (prefers-reduced-motion: reduce) {
          .snav, .smenu, .smenu__list li, .smenu__foot { transition: none; }
        }
      `}</style>

      <nav className={`snav${scrolled ? " snav--scrolled" : ""}${hidden && !open ? " snav--hidden" : ""}${open ? " snav--open" : ""}`} aria-label="Main">
        <Link href={home} className="snav__logo" aria-label="Lucaseo — home">
          <Image src="/logo.png" alt="Lucaseo" width={60} height={60} priority style={{ width: "auto", height: "38px" }} />
        </Link>

        <ul className="snav__links">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={`snav__link${isActive(l.href) ? " snav__link--active" : ""}`} aria-current={isActive(l.href) ? "page" : undefined}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <PrefillQuoteButton message="" className="snav__cta">
          {ctaLabel}
          <span className="snav__cta-dot" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </PrefillQuoteButton>

        <button
          className={`snav__burger${open ? " snav__burger--open" : ""}`}
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-menu"
        >
          <span />
          <span />
        </button>
      </nav>

      <div id="site-menu" className={`smenu${open ? " smenu--open" : ""}`} aria-hidden={!open}>
        <ul className="smenu__list">
          {mobileLinks.map((l, i) => (
            <li key={l.href} style={{ "--i": i } as React.CSSProperties}>
              <Link href={l.href} className={`smenu__link${isActive(l.href) ? " smenu__link--active" : ""}`} tabIndex={open ? 0 : -1}>
                {l.label}
                <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
            </li>
          ))}
        </ul>
        <div className="smenu__foot">
          <div onClick={() => setOpen(false)}>
            <PrefillQuoteButton message="" className="smenu__cta">
              {ctaLabel}
              <span className="snav__cta-dot" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
            </PrefillQuoteButton>
          </div>
          <a className="smenu__mail" href="mailto:hola@lucaseo.com" tabIndex={open ? 0 : -1}>
            hola@lucaseo.com
          </a>
        </div>
      </div>
    </>
  );
}
