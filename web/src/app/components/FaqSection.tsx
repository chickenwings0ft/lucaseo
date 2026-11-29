"use client";
import { useRef, useState } from "react";
import Link from "next/link";

export interface FaqItem {
  q: string;
  a: string;
  /** Optional "see also" link rendered as a citation under the answer — kept
   * separate from `a` so the FAQPage schema's answer text stays plain. */
  citeLink?: { text: string; href: string };
}

interface Props {
  topic: string;
  faqs: FaqItem[];
  title?: string;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 60);
}

export default function FaqSection({ topic, faqs, title }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const detailsRefs = useRef<(HTMLDetailsElement | null)[]>([]);

  function handleToggle(i: number) {
    if (openIndex === i) {
      setOpenIndex(null);
      return;
    }
    if (openIndex !== null && detailsRefs.current[openIndex]) {
      detailsRefs.current[openIndex]!.open = false;
    }
    setOpenIndex(i);
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const heading = title ?? `Preguntas frecuentes sobre ${topic}`;

  return (
    <>
      <style>{`
        .faqm { max-width: 1280px; margin: 0 auto; padding: 6rem 2rem; display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.35fr); gap: 3rem 4rem; align-items: start; }
        .faqm__side { position: sticky; top: 96px; }
        .faqm__label { display: inline-flex; align-items: center; gap: 0.625rem; font-size: 0.8125rem; font-weight: 600; color: var(--brand); margin-bottom: 1.25rem; }
        .faqm__label::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: currentColor; box-shadow: 0 0 0 4px rgba(0,74,173,0.14); }
        .faqm__title { font-family: var(--font-display); font-weight: 600; font-size: clamp(1.875rem, 3.4vw, 2.875rem); line-height: 1.04; letter-spacing: -0.045em; text-wrap: balance; }
        .faqm__note { margin-top: 1.25rem; font-size: 0.9375rem; line-height: 1.6; color: var(--muted); max-width: 32ch; }
        .faqm__note a { color: var(--brand); font-weight: 600; }
        .faqm__list { display: flex; flex-direction: column; gap: 8px; }
        .faqm details { border-radius: 20px; background: var(--mist); transition: background-color 300ms var(--ease-out), color 300ms; }
        .faqm details::details-content { block-size: 0; overflow: hidden; transition: block-size 450ms var(--ease-out), content-visibility 450ms allow-discrete; }
        .faqm details[open]::details-content { block-size: auto; }
        .faqm details[open] { background: var(--brand); color: #fff; }
        .faqm summary { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1.125rem 1.125rem 1.125rem 1.5rem; cursor: pointer; list-style: none; font-weight: 600; font-size: 1rem; line-height: 1.45; }
        .faqm summary::-webkit-details-marker { display: none; }
        .faqm summary::marker { content: ""; }
        @media (hover: hover) and (pointer: fine) { .faqm details:not([open]) summary:hover { color: var(--brand); } .faqm details:not([open]):hover { background: var(--mist-deep); } }
        .faqm__plus { position: relative; flex-shrink: 0; width: 34px; height: 34px; border-radius: 50%; background: #fff; }
        .faqm__plus::before, .faqm__plus::after { content: ''; position: absolute; left: 50%; top: 50%; width: 12px; height: 2px; border-radius: 1px; background: var(--brand); transform: translate(-50%, -50%); transition: transform 350ms var(--ease-out); }
        .faqm__plus::after { transform: translate(-50%, -50%) rotate(90deg); }
        .faqm details[open] .faqm__plus::after { transform: translate(-50%, -50%) rotate(0deg); }
        .faqm__answer { padding: 0 1.5rem 1.5rem; font-size: 0.9375rem; line-height: 1.7; color: rgba(255,255,255,0.86); max-width: 66ch; }
        .faqm__cite { margin-top: 0.875rem; }
        .faqm__cite a { display: inline-flex; align-items: center; gap: 0.375rem; color: #fff; font-weight: 600; text-decoration: none; padding: 0.4rem 0.875rem; border-radius: 999px; background: rgba(255,255,255,0.14); }
        .faqm__cite a:hover { background: rgba(255,255,255,0.22); }
        @media (max-width: 900px) {
          .faqm { grid-template-columns: minmax(0, 1fr); padding: 4rem 1.25rem; gap: 2rem; }
          .faqm__side { position: static; }
        }
      `}</style>

      <section className="faqm" itemScope itemType="https://schema.org/FAQPage">
        <div className="faqm__side">
          <span className="faqm__label">FAQ</span>
          <h2 className="faqm__title">{heading}</h2>
          <p className="faqm__note">
            Can’t find your answer? <Link href="/contact">Ask me directly</Link>. I reply within 24 hours.
          </p>
        </div>
        <div className="faqm__list">
          {faqs.map((f, i) => (
            <details
              key={i}
              id={`faq-${slugify(f.q)}`}
              ref={(el) => {
                detailsRefs.current[i] = el;
              }}
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
              onToggle={(e) => {
                if ((e.target as HTMLDetailsElement).open) handleToggle(i);
              }}
            >
              <summary>
                <span itemProp="name">{f.q}</span>
                <span className="faqm__plus" aria-hidden="true" />
              </summary>
              <div className="faqm__answer" itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                <p itemProp="text">{f.a}</p>
                {f.citeLink && (
                  <p className="faqm__cite">
                    <Link href={f.citeLink.href}>{f.citeLink.text}</Link>
                  </p>
                )}
              </div>
            </details>
          ))}
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
