"use client";
import type { ReactNode } from "react";
import Link from "next/link";

interface ServiceAreaMapProps {
  eyebrow?: string;
  title?: ReactNode;
  statLabel?: string;
  linkedSuburbs?: Record<string, string>;
}

const row1 = [
  "Surfers Paradise", "Broadbeach", "Southport", "Robina", "Burleigh Heads",
  "Coolangatta", "Palm Beach", "Nerang", "Coomera", "Helensvale",
  "Mermaid Beach", "Miami", "Currumbin", "Varsity Lakes", "Labrador",
  "Main Beach", "Ashmore", "Carrara", "Runaway Bay", "Pacific Pines",
  "Hope Island", "Oxenford", "Upper Coomera", "Pimpama", "Ormeau",
];

const row2 = [
  "Advancetown", "Alberton", "Arundel", "Austinville", "Benowa",
  "Biggera Waters", "Bilinga", "Bonogin", "Broadbeach Waters", "Bundall",
  "Burleigh Waters", "Cedar Creek", "Clagiraba", "Clear Island Waters",
  "Coombabah", "Currumbin Waters", "Currumbin Valley", "Eagle Heights",
  "Elanora", "Gaven", "Gilberton", "Gilston", "Guanaba", "Highland Park",
  "Hollywell", "Illanbah", "Isle of Capri", "Jacobs Well", "Kingsholme",
  "Kirra", "Lamington", "Lower Beechmont", "Luscombe", "Maudsland",
];

const row3 = [
  "Mermaid Waters", "Merrimac", "Molendinar", "Mount Nathan",
  "Mount Tamborine", "Mudgeeraba", "Natural Bridge", "Neranwood",
  "Nobbys Beach", "Norwell", "Numinbah Valley", "Ormeau Hills",
  "Paradise Point", "Parkwood", "Reedy Creek", "Sanctuary Cove",
  "South Stradbroke", "Springbrook", "Stapylton", "Steiglitz",
  "Tabragalba", "Tallai", "Tallebudgera", "Tallebudgera Valley", "Tugun",
  "Willowvale", "Wongawallan", "Woongoolba", "Worongary", "Yatala",
];

function Ticker({ items, direction, speed, linkedSuburbs }: { items: string[]; direction: "left" | "right"; speed: number; linkedSuburbs?: Record<string, string> }) {
  const doubled = [...items, ...items];
  return (
    <div className="sam-track-wrap">
      <div
        className={`sam-track sam-track--${direction}`}
        style={{ animationDuration: `${speed}s` }}
      >
        {doubled.map((s, i) => {
          const href = linkedSuburbs?.[s];
          // The list is duplicated to create a seamless scrolling loop — hide the
          // second copy from assistive tech so screen readers don't announce every
          // suburb twice.
          const hidden = i >= items.length;
          return href ? (
            <Link key={`${s}-${i}`} href={href} className="sam-chip sam-chip--link" aria-hidden={hidden || undefined} tabIndex={hidden ? -1 : undefined}>{s}</Link>
          ) : (
            <span key={`${s}-${i}`} className="sam-chip" aria-hidden={hidden || undefined}>{s}</span>
          );
        })}
      </div>
    </div>
  );
}

export default function ServiceAreaMap({
  eyebrow = "Service Area",
  title = <>Wherever you are on the <em>Gold Coast</em>, we&apos;ve got you covered.</>,
  statLabel = "Gold Coast suburbs served",
  linkedSuburbs,
}: ServiceAreaMapProps) {
  const total = row1.length + row2.length + row3.length;

  return (
    <section className="sam" id="service-area">
      <style>{`
        .sam { position: relative; padding: 5.5rem 0; margin: 0 12px; border-radius: 28px; background: var(--ink); overflow: hidden; isolation: isolate; }
        @media (max-width: 900px) { .sam { margin: 0 8px; border-radius: 22px; padding: 4rem 0; } }
        .sam-glow { position: absolute; top: -20%; right: -10%; width: 60%; height: 140%; background: radial-gradient(circle, rgba(0,74,173,0.25) 0%, transparent 70%); pointer-events: none; }
        .sam-head { position: relative; z-index: 1; max-width: 1280px; margin: 0 auto 3rem; padding: 0 2.5rem; display: flex; align-items: flex-end; justify-content: space-between; gap: 2rem; flex-wrap: wrap; }
        .sam-tag { display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.75rem; font-weight: 600; color: #8fb4ff; margin-bottom: 1.25rem; }
        .sam-tag::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: #4d9aff; box-shadow: 0 0 0 0 rgba(77,154,255,0.6); animation: sam-pulse 2s infinite; }
        @keyframes sam-pulse { 0% { box-shadow: 0 0 0 0 rgba(77,154,255,0.5); } 70% { box-shadow: 0 0 0 10px rgba(77,154,255,0); } 100% { box-shadow: 0 0 0 0 rgba(77,154,255,0); } }
        .sam-title { font-family: var(--font-display); font-weight: 600; font-size: clamp(2rem, 4vw, 3.25rem); letter-spacing: -0.045em; line-height: 1.02; color: #fff; text-wrap: balance; max-width: 560px; }
        .sam-title em { font-style: normal; color: rgba(255,255,255,0.45); }
        .sam-stat { text-align: right; flex-shrink: 0; }
        .sam-stat-n { font-family: var(--font-display); font-weight: 700; font-variation-settings: "wdth" 112; font-size: clamp(3rem, 6vw, 5rem); color: #fff; letter-spacing: -0.06em; line-height: 0.9; }
        .sam-stat-l { font-size: 0.8125rem; color: rgba(255,255,255,0.5); margin-top: 0.25rem; }

        .sam-tracks { position: relative; z-index: 1; display: flex; flex-direction: column; gap: 0.75rem; mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); -webkit-mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); }
        .sam-track-wrap { overflow: hidden; width: 100%; }
        .sam-track { display: flex; gap: 0.625rem; width: max-content; }
        .sam-track--left { animation: sam-scroll-left linear infinite; }
        .sam-track--right { animation: sam-scroll-right linear infinite; }
        .sam-tracks:hover .sam-track { animation-play-state: paused; }
        @keyframes sam-scroll-left { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes sam-scroll-right { from { transform: translateX(-50%); } to { transform: translateX(0); } }

        .sam-chip { display: inline-flex; align-items: center; padding: 0.4rem 0.85rem; border-radius: 999px; font-size: 0.75rem; font-weight: 500; border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.04); color: rgba(255,255,255,0.65); white-space: nowrap; margin: 0; }
        .sam-chip--link { text-decoration: none; border-color: rgba(77,154,255,0.35); color: #4d9aff; transition: background 0.2s, border-color 0.2s; }
        .sam-chip--link:hover { background: rgba(77,154,255,0.12); border-color: #4d9aff; }

        @media (max-width: 640px) {
          .sam-head { padding: 0 1.25rem; }
        }
      `}</style>

      <div className="sam-glow" />

      <div className="sam-head">
        <div>
          <div className="sam-tag">{eyebrow}</div>
          <h2 className="sam-title">{title}</h2>
        </div>
        <div className="sam-stat">
          <div className="sam-stat-n">{total}+</div>
          <div className="sam-stat-l">{statLabel}</div>
        </div>
      </div>

      <div className="sam-tracks">
        <Ticker items={row1} direction="left" speed={38} linkedSuburbs={linkedSuburbs} />
        <Ticker items={row2} direction="right" speed={46} />
        <Ticker items={row3} direction="left" speed={42} />
      </div>
    </section>
  );
}
