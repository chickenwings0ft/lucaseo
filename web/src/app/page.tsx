import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ServiceNav from "./components/ServiceNav";
import ServiceAreaMap from "./components/ServiceAreaMap";
import EnContactSection from "./components/EnContactSection";
import SiteFooter from "./components/SiteFooter";
import HeroVideo from "./components/HeroVideo";
import { clients } from "@/lib/clientsData";
import { getBlogPosts, type BlogListItem } from "@/lib/blog";
import { suburbSeoProfiles } from "@/lib/suburbSeoData";

export const metadata: Metadata = {
  title: "Lucaseo — Digital Marketing Agency Gold Coast | SEO, Ads, Web & AI",
  description:
    "Gold Coast digital marketing agency. SEO, Google Ads, social media, web design and AI automation that gets your business found, chosen and growing. Free on-site visit.",
  alternates: { canonical: "https://lucaseo.com" },
};

export const revalidate = 60;

const CALENDLY = "https://calendly.com/lucaseo/30min?back=1";

const linkedSuburbs = Object.fromEntries(suburbSeoProfiles.map((s) => [s.name, `/seo/${s.slug}`]));

const clientLogos: Record<string, string> = {
  macheta: "/macheta-logo.png",
  roots: "/roots-logo.png",
  briya: "/briya-logo.png",
};

const faqs = [
  {
    q: "Do you only work with Gold Coast businesses?",
    a: "Most clients are on the Gold Coast and in Northern NSW, where I can visit in person. I also work remotely with businesses anywhere in Australia.",
  },
  {
    q: "What does the free consultation include?",
    a: "A 30-minute call or a visit to your business to see how customers find you today and where they drop off. You get honest advice, even if the answer is that you don’t need me yet.",
  },
  {
    q: "Who will I be dealing with?",
    a: "Me, Lucas. There are no account managers or hand-offs: I set the strategy, do the work and look at the numbers with you.",
  },
  {
    q: "How long until I see results?",
    a: "Google Ads can bring enquiries in the first weeks once campaigns and tracking are live. SEO builds over months. Either way, the monthly report shows leads, conversions and cost per lead, so you can see where it’s heading.",
  },
  {
    q: "Do I need a new website before running ads?",
    a: "Not always. If your current site loads fast and makes it easy to call or enquire, we can start with ads straight away. If it doesn’t, ad money gets wasted, and I’ll tell you before you spend it.",
  },
  {
    q: "Can you get my business recommended by ChatGPT and AI search?",
    a: "Yes. AI search optimisation is part of the SEO work: clear service pages, consistent business details and content that answers the questions people ask assistants like ChatGPT, Gemini and Perplexity.",
  },
];

function Arrow({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
      <path d="M5 15 15 5M7 5h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const icons = {
  ads: "M4 13V8l11-4v13L4 13Zm0 0 1.5 5h2.5l-1-4.2M15 8.5c1.7 0 3 1.1 3 2.5s-1.3 2.5-3 2.5",
  web: "M3 5.5A1.5 1.5 0 0 1 4.5 4h15A1.5 1.5 0 0 1 21 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5v-13ZM3 9h18M6.5 6.5h.01M9 6.5h.01",
  ai: "M12 3c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7ZM19 15c.3 1.7 1 2.4 2.5 2.7-1.6.3-2.2 1-2.5 2.6-.3-1.6-1-2.3-2.5-2.6 1.6-.3 2.2-1 2.5-2.7Z",
  bookings: "M4 6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5v12a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-12ZM4 10h16M8.5 3v4M15.5 3v4",
  social: "M20 11.5a7.5 7.5 0 0 1-11.1 6.6L4 19.5l1.4-4.6A7.5 7.5 0 1 1 20 11.5ZM9 11.5h.01M12.5 11.5h.01M16 11.5h.01",
};

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" });

export default async function HomePage() {
  let posts: BlogListItem[] = [];
  try {
    posts = (await getBlogPosts()).slice(0, 4);
  } catch {
    posts = [];
  }
  const [featured, ...morePosts] = posts;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <div className="hm">
      <ServiceNav locale="en" />
      <style>{CSS}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* ── Hero ── */}
      <section className="hm-hero">
        <div className="hm-hero__frame">
          <HeroVideo className="hm-hero__video" src="/hero-video.mp4" poster="/hero-poster.jpg" />
          <p className="hm-giant" aria-label="Get found.">
            <span className="hm-giant__line">
              <span style={{ animationDelay: "80ms" }}>Get</span>
            </span>{" "}
            <span className="hm-giant__line">
              <span style={{ animationDelay: "180ms" }}>found.</span>
            </span>
          </p>

          <div className="hm-hero__bottom">
            <div className="hm-hero__copy">
              <h1>Gold Coast digital marketing that turns searches into calls.</h1>
              <p>SEO, Google Ads, websites and AI automation. You deal with me, Lucas, from the first visit to the monthly report.</p>
              <div className="hm-actions">
                <a href={CALENDLY} className="hm-btn">
                  Book a free consultation
                  <span className="hm-btn__dot">
                    <Arrow />
                  </span>
                </a>
                <a href="#contact" className="hm-btn hm-btn--ghost">
                  Get a quote
                </a>
              </div>
            </div>

            <Link href="/clients/macheta" className="hm-hero__card">
              <span className="hm-hero__card-logo">
                <Image src="/macheta-logo.png" alt="" width={96} height={54} />
              </span>
              <span className="hm-hero__card-text">
                <small>Latest project</small>
                <strong>Macheta</strong>
                <span>Their own ordering system, so delivery apps don’t take the cut.</span>
              </span>
              <span className="hm-round hm-round--light">
                <Arrow />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Statement ── */}
      <section className="hm-wrap hm-statement">
        <div className="hm-fact">
          <strong>1–2 weeks</strong>
          <span>from kick-off to a live, fast website</span>
        </div>
        <p className="hm-big">
          <b>Most businesses don’t need more marketing.</b> They need the right people to{" "}
          <span className="hm-chip hm-chip--google">
            <Image src="/mockup-seo.png" alt="" width={128} height={192} />
          </span>{" "}
          find them, <b>trust what they see and get in touch</b> — and someone who checks{" "}
          <span className="hm-chip hm-chip--wide">
            <Image src="/nfc-review-cards-hero.png" alt="" width={120} height={80} />
          </span>{" "}
          <b>it actually worked.</b>
        </p>
      </section>

      {/* ── Services ── */}
      <section className="hm-wrap hm-section" id="services">
        <div className="hm-head">
          <h2 className="hm-h2">
            Everything that gets
            <span>you found online.</span>
          </h2>
          <p>Pick one service or combine them. Every plan starts with a free visit to understand your business first.</p>
        </div>

        <div className="hm-svc">
          <Link href="/seo" className="hm-svc__feature">
            <div className="hm-svc__feature-text">
              <h3>SEO &amp; AI search</h3>
              <p>Rank on Google and get recommended by ChatGPT, Gemini and Perplexity when locals ask for what you do.</p>
            </div>
            <Image className="hm-svc__phone" src="/mockup-seo.png" alt="Google results showing Lucaseo in an AI Overview" width={1024} height={1536} sizes="(min-width: 900px) 30vw, 60vw" />
            <span className="hm-round hm-round--light hm-svc__go">
              <Arrow />
            </span>
          </Link>

          {[
            { href: "/sem", title: "Paid ads", text: "Google, Meta and TikTok campaigns that turn clicks into enquiries.", icon: icons.ads },
            { href: "/web", title: "Web design", text: "Fast sites built to convert, live in one to two weeks.", icon: icons.web },
            { href: "/ai-automation-gold-coast", title: "AI automation", text: "Receptionists, follow-ups and quotes that run on their own.", icon: icons.ai },
            { href: "/social-media", title: "Social media", text: "Content and paid social that keeps you in front of locals.", icon: icons.social },
          ].map((s) => (
            <Link key={s.href} href={s.href} className="hm-svc__card">
              <span className="hm-svc__icon">
                <Icon d={s.icon} />
              </span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
              <span className="hm-round hm-svc__go">
                <Arrow />
              </span>
            </Link>
          ))}

          <Link href="/restaurant-booking-system" className="hm-svc__card hm-svc__card--wide">
            <span className="hm-svc__icon">
              <Icon d={icons.bookings} />
            </span>
            <div>
              <h3>Restaurant booking system</h3>
              <p>Online bookings, live floor plan and waitlist, set up for your restaurant.</p>
            </div>
            <span className="hm-round hm-svc__go">
              <Arrow />
            </span>
          </Link>
        </div>
      </section>

      {/* ── Found / Chosen ── */}
      <section className="hm-band" aria-labelledby="band-title">
        <h2 id="band-title" className="hm-band__row">
          <span className="hm-band__word hm-band__word--fog">Found.</span>
          <Link href="/nfc-review-cards" className="hm-band__card" aria-label="NFC review cards">
            <Image src="/nfc-review-cards-hero.png" alt="Tap-to-review Google NFC cards" fill sizes="(min-width: 900px) 22vw, 40vw" />
            <span className="hm-round hm-band__btn">
              <Arrow />
            </span>
          </Link>
          <span className="hm-band__word">Chosen.</span>
        </h2>
        <p className="hm-band__caption">
          Being found gets you the click. Reviews, a fast site and a clear offer get you the call. That’s why every plan covers both, down to{" "}
          <Link href="/nfc-review-cards">tap-to-review NFC cards</Link> delivered in 48 hours on the Gold Coast.
        </p>
      </section>

      {/* ── Work ── */}
      <section className="hm-wrap hm-section">
        <div className="hm-head">
          <h2 className="hm-h2">
            Real businesses,
            <span>real projects.</span>
          </h2>
          <p>Restaurants and local businesses that now take orders, rank and run ads on their own terms.</p>
        </div>
        <div className="hm-work">
          {clients.map((c) => (
            <Link key={c.slug} href={`/clients/${c.slug}`} className="hm-case">
              <span className="hm-case__logo">
                {clientLogos[c.slug] && <Image src={clientLogos[c.slug]} alt={`${c.name} logo`} width={240} height={160} />}
              </span>
              <span className="hm-case__meta">{c.industry}</span>
              <h3>{c.name}</h3>
              <p>{c.tagline}</p>
              <span className="hm-case__foot">
                <span className="hm-case__tags">
                  {c.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </span>
                <span className="hm-round">
                  <Arrow />
                </span>
              </span>
            </Link>
          ))}
          <a href={CALENDLY} className="hm-case hm-case--cta">
            <span className="hm-case__cta-big">Your business, next.</span>
            <p>Tell me what you sell and who you want more of. I’ll come back with a plan you can read in five minutes.</p>
            <span className="hm-case__foot">
              <span>Book a free visit</span>
              <span className="hm-round hm-round--light">
                <Arrow />
              </span>
            </span>
          </a>
        </div>
      </section>

      {/* ── Process ── */}
      <section className="hm-process">
        <div className="hm-wrap">
          <h2 className="hm-h2 hm-h2--dark">
            From first visit
            <span>to monthly report.</span>
          </h2>
          <div className="hm-process__grid">
            <ol className="hm-steps hm-steps--left">
              <li>
                <span className="hm-steps__n">1</span>
                <h3>Free visit</h3>
                <p>I come to your business, see how customers find you today and where they drop off.</p>
              </li>
              <li>
                <span className="hm-steps__n">2</span>
                <h3>A plan in plain English</h3>
                <p>A fixed proposal: what I’ll do, what it costs and what you should expect from it.</p>
              </li>
            </ol>
            <div className="hm-process__img">
              <Image src="/mockup-seo-ai.png" alt="ChatGPT recommending Lucaseo on a laptop" width={1536} height={1024} sizes="(min-width: 900px) 40vw, 90vw" />
            </div>
            <ol className="hm-steps hm-steps--right" start={3}>
              <li>
                <span className="hm-steps__n">3</span>
                <h3>Build and launch</h3>
                <p>Websites go live in one to two weeks. Campaigns start as soon as tracking is in place.</p>
              </li>
              <li>
                <span className="hm-steps__n">4</span>
                <h3>Monthly report</h3>
                <p>Leads, conversions and cost per lead. What worked, and what changes next month.</p>
              </li>
            </ol>
          </div>
          <div className="hm-process__cta">
            <a href={CALENDLY} className="hm-btn">
              Book a free visit
              <span className="hm-btn__dot">
                <Arrow />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ── Numbers ── */}
      <section className="hm-wrap hm-section">
        <h2 className="hm-h2 hm-h2--center">
          Straight answers, <span>in numbers.</span>
        </h2>
        <div className="hm-bento">
          <div className="hm-bento__a">
            <strong>24h</strong>
            <p>Longest you’ll wait for a reply. Usually it’s the same day.</p>
          </div>
          <div className="hm-bento__b">
            <strong>1–2 wks</strong>
            <p>From kick-off to a live website.</p>
          </div>
          <div className="hm-bento__d">
            <strong>1</strong>
            <p>Person on your account. No hand-offs, no “the team”.</p>
          </div>
          <Link href="/nfc-review-cards" className="hm-bento__c">
            <Image src="/nfc-review-cards-hero.png" alt="" fill sizes="(min-width: 900px) 33vw, 100vw" />
            <span className="hm-bento__c-text">
              <strong>48h</strong>
              <p>NFC review cards delivered anywhere on the Gold Coast, from A$39.</p>
            </span>
          </Link>
        </div>
      </section>

      <ServiceAreaMap linkedSuburbs={linkedSuburbs} />

      {/* ── Journal ── */}
      {featured && (
        <section className="hm-wrap hm-section">
          <div className="hm-head">
            <h2 className="hm-h2">
              Notes from
              <span>the journal.</span>
            </h2>
            <Link href="/blog" className="hm-link">
              All articles
            </Link>
          </div>
          <div className={`hm-journal${morePosts.length === 0 ? " hm-journal--single" : ""}`}>
            <Link href={`/blog/${featured.slug}`} className="hm-journal__feature">
              <span className="hm-journal__img">
                <Image src={featured.headerImage.url} alt={featured.headerImageAlt} fill sizes="(min-width: 900px) 55vw, 100vw" />
              </span>
              <span className="hm-journal__body">
                <span className="hm-journal__date">{formatDate(featured.publishedAt)}</span>
                <h3>{featured.title}</h3>
                <p>{featured.excerpt}</p>
                {morePosts.length === 0 && <span className="hm-link">Read the article</span>}
              </span>
            </Link>
            {morePosts.length > 0 && (
            <ul className="hm-journal__list">
              {morePosts.map((p) => (
                <li key={p._id}>
                  <Link href={`/blog/${p.slug}`}>
                    <span className="hm-journal__thumb">
                      <Image src={p.headerImage.url} alt={p.headerImageAlt} fill sizes="120px" />
                    </span>
                    <span>
                      <span className="hm-journal__date">{formatDate(p.publishedAt)}</span>
                      <strong>{p.title}</strong>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            )}
          </div>
        </section>
      )}

      {/* ── FAQ ── */}
      <section className="hm-wrap hm-section hm-faq">
        <div className="hm-faq__side">
          <h2 className="hm-h2">
            Questions,
            <span>answered.</span>
          </h2>
          <div className="hm-faq__help">
            <strong>Still not sure?</strong>
            <p>Book a free 30-minute call and ask me anything about your marketing.</p>
            <a href={CALENDLY} className="hm-btn">
              Book a call
              <span className="hm-btn__dot">
                <Arrow />
              </span>
            </a>
          </div>
        </div>
        <div className="hm-faq__list">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>
                {f.q}
                <span className="hm-faq__plus" aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <EnContactSection />
      <SiteFooter locale="en" />
    </div>
  );
}

const CSS = `
  .hm { --ink: #071a3d; --brand: #004aad; --signal: #3d7bff; --mist: #eef2f8; --fog: #9aa3b5; --display: var(--font-archivo), system-ui, sans-serif; }
  .hm-wrap { max-width: 1280px; margin: 0 auto; padding-left: 2rem; padding-right: 2rem; }
  .hm-section { padding-top: 5.5rem; padding-bottom: 5.5rem; }

  .hm-h2 { font-family: var(--display); font-weight: 600; font-size: clamp(2.25rem, 4.6vw, 4rem); line-height: 1; letter-spacing: -0.045em; color: var(--text); }
  .hm-h2 span { display: block; color: var(--fog); }
  .hm-h2--dark { color: #fff; }
  .hm-h2--dark span { color: rgba(255,255,255,0.42); }
  .hm-h2--center { text-align: center; margin-bottom: 3rem; }
  .hm-h2--center span { display: inline; }
  .hm-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 2rem; margin-bottom: 2.75rem; flex-wrap: wrap; }
  .hm-head > p { max-width: 34ch; font-size: 0.9375rem; line-height: 1.65; color: var(--muted); }
  .hm-link { font-weight: 600; font-size: 0.9375rem; color: var(--brand); text-decoration: none; border-bottom: 1.5px solid currentColor; padding-bottom: 2px; }

  .hm-round { display: inline-grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: var(--brand); color: #fff; flex-shrink: 0; transition: transform 240ms var(--ease-out), background-color 200ms; }
  .hm-round--light { background: #fff; color: var(--brand); }

  .hm-btn { display: inline-flex; align-items: center; gap: 0.875rem; height: 52px; padding: 0 0.375rem 0 1.375rem; border-radius: 999px; background: #fff; color: var(--ink); font-weight: 600; font-size: 0.9375rem; text-decoration: none; transition: transform 160ms var(--ease-out), box-shadow 200ms var(--ease-out); }
  .hm-btn__dot { display: inline-grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--brand); color: #fff; transition: transform 240ms var(--ease-out); }
  .hm-btn--ghost { padding: 0 1.375rem; background: transparent; color: #fff; border: 1px solid rgba(255,255,255,0.45); }
  .hm-btn:active { transform: scale(0.97); }
  .hm-btn:focus-visible, .hm a:focus-visible, .hm summary:focus-visible { outline: 2px solid var(--signal); outline-offset: 3px; }
  @media (hover: hover) and (pointer: fine) {
    .hm-btn:hover .hm-btn__dot, a:hover > .hm-round, a:hover .hm-case__foot .hm-round { transform: rotate(45deg); }
    .hm-btn--ghost:hover { background: rgba(255,255,255,0.1); border-color: #fff; }
  }

  /* Hero */
  .hm-hero { padding: calc(var(--nav-height) + 12px) 12px 0; }
  .hm-hero__frame { position: relative; isolation: isolate; overflow: hidden; border-radius: 28px; min-height: calc(100svh - var(--nav-height) - 24px); display: flex; flex-direction: column; justify-content: space-between; background: var(--ink); color: #fff; }
  .hm-hero__video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 60% center; z-index: -2; }
  .hm-hero__frame::after { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(180deg, rgba(7,26,61,0.35) 0%, rgba(7,26,61,0) 35%, rgba(7,26,61,0.25) 60%, rgba(7,26,61,0.88) 100%); }
  .hm-giant { font-family: var(--display); font-weight: 800; font-variation-settings: "wdth" 118; font-size: clamp(3.75rem, 13.2vw, 13.5rem); line-height: 0.82; letter-spacing: -0.055em; text-transform: uppercase; padding: 1.5rem 1.75rem 0; white-space: nowrap; }
  .hm-giant__line { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.04em; }
  .hm-giant__line > span { display: inline-block; animation: hm-rise 900ms var(--ease-out) both; }
  @keyframes hm-rise { from { transform: translateY(105%); } to { transform: none; } }
  .hm-hero__bottom { display: flex; align-items: flex-end; justify-content: space-between; gap: 2rem; padding: 2rem 1.75rem 1.75rem; }
  .hm-hero__copy { max-width: 560px; animation: hm-fade 800ms 420ms var(--ease-out) both; }
  @keyframes hm-fade { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
  .hm-hero__copy h1 { font-family: var(--display); font-weight: 600; font-size: clamp(1.5rem, 2.6vw, 2.25rem); line-height: 1.08; letter-spacing: -0.035em; margin-bottom: 0.875rem; text-wrap: balance; }
  .hm-hero__copy p { font-size: 1rem; line-height: 1.6; color: rgba(255,255,255,0.78); max-width: 46ch; margin-bottom: 1.5rem; }
  .hm-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; }
  .hm-actions--center { justify-content: center; }
  .hm-hero__card { display: flex; align-items: center; gap: 0.875rem; width: 360px; padding: 0.75rem; border-radius: 20px; text-decoration: none; color: #fff; background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.2); -webkit-backdrop-filter: blur(18px); backdrop-filter: blur(18px); animation: hm-fade 800ms 560ms var(--ease-out) both; }
  .hm-hero__card-logo { flex-shrink: 0; display: grid; place-items: center; width: 72px; height: 72px; border-radius: 14px; background: #fff; overflow: hidden; }
  .hm-hero__card-logo img { width: 62px; height: auto; }
  .hm-hero__card-text { display: flex; flex-direction: column; gap: 0.125rem; min-width: 0; }
  .hm-hero__card-text small { font-size: 0.75rem; color: rgba(255,255,255,0.65); }
  .hm-hero__card-text strong { font-family: var(--display); font-weight: 600; font-size: 1.0625rem; letter-spacing: -0.02em; }
  .hm-hero__card-text span { font-size: 0.8125rem; line-height: 1.45; color: rgba(255,255,255,0.8); }

  /* Statement */
  .hm-statement { display: grid; grid-template-columns: 210px minmax(0, 1fr); gap: 3.5rem; align-items: start; padding-top: 7rem; padding-bottom: 4rem; }
  .hm-fact { border: 1px solid var(--border); border-radius: 22px; padding: 1.25rem 1.25rem 1.375rem; margin-top: 0.5rem; }
  .hm-fact strong { display: block; font-family: var(--display); font-weight: 700; font-size: 2rem; letter-spacing: -0.04em; color: var(--brand); margin-bottom: 0.375rem; }
  .hm-fact span { font-size: 0.875rem; line-height: 1.5; color: var(--muted); }
  .hm-big { font-family: var(--display); font-weight: 500; font-size: clamp(1.75rem, 3.5vw, 3.125rem); line-height: 1.14; letter-spacing: -0.035em; color: var(--fog); max-width: 30ch; }
  .hm-big b { font-weight: 500; color: var(--text); }
  .hm-chip { display: inline-block; vertical-align: -0.12em; width: 1.6em; height: 0.92em; border-radius: 999px; overflow: hidden; background: var(--mist); }
  .hm-chip img { width: 100%; height: 100%; object-fit: cover; object-position: center 40%; }
  .hm-chip--wide { width: 2.2em; }
  .hm-chip--google { width: 2em; }
  .hm-chip--google img { object-position: center 7%; transform: scale(1.35); }

  /* Services */
  .hm-svc { display: grid; grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr) minmax(0, 1fr); grid-template-rows: repeat(2, minmax(260px, auto)); gap: 12px; }
  .hm-svc__feature { grid-row: span 2; position: relative; overflow: hidden; border-radius: 26px; padding: 2rem; color: #fff; text-decoration: none; background: radial-gradient(120% 90% at 100% 100%, #2f6bff 0%, var(--brand) 45%, var(--ink) 100%); min-height: 540px; }
  .hm-svc__feature-text { position: relative; z-index: 1; max-width: 22rem; }
  .hm-svc__feature h3 { font-family: var(--display); font-weight: 600; font-size: clamp(1.75rem, 2.6vw, 2.5rem); letter-spacing: -0.04em; line-height: 1; margin-bottom: 0.875rem; }
  .hm-svc__feature p { font-size: 0.9375rem; line-height: 1.6; color: rgba(255,255,255,0.78); }
  .hm-svc__phone { position: absolute; right: -3%; bottom: -14%; width: 64%; height: auto; transform: rotate(-9deg); transition: transform 500ms var(--ease-out); }
  .hm-svc__go { position: absolute; left: 2rem; bottom: 2rem; }
  .hm-svc__card { position: relative; display: flex; flex-direction: column; justify-content: space-between; gap: 2rem; border-radius: 26px; padding: 1.5rem; background: var(--mist); color: var(--text); text-decoration: none; transition: background-color 200ms; }
  .hm-svc__card .hm-svc__go { left: auto; right: 1.25rem; top: 1.25rem; bottom: auto; }
  .hm-svc__card--wide { grid-column: 1 / -1; flex-direction: row; align-items: center; justify-content: flex-start; gap: 1.5rem; }
  .hm-svc__card--wide p { max-width: none; min-height: 0; }
  .hm-svc__card--wide .hm-svc__go { position: static; margin-left: auto; }
  .hm-svc__icon { flex-shrink: 0; display: grid; place-items: center; width: 48px; height: 48px; border-radius: 14px; background: #fff; color: var(--brand); }
  .hm-svc__card h3 { font-family: var(--display); font-weight: 600; font-size: 1.375rem; letter-spacing: -0.03em; margin-bottom: 0.375rem; }
  .hm-svc__card p { font-size: 0.875rem; line-height: 1.55; color: var(--muted); max-width: 30ch; min-height: 4.65em; }
  @media (hover: hover) and (pointer: fine) {
    .hm-svc__card:hover { background: #e3e9f4; }
    .hm-svc__feature:hover .hm-svc__phone { transform: rotate(-6deg) translateY(-8px); }
  }

  /* Found / Chosen */
  .hm-band { padding: 3rem 1rem 6rem; overflow: hidden; }
  .hm-band__row { display: flex; align-items: center; justify-content: center; gap: clamp(0.75rem, 2.5vw, 2.5rem); }
  .hm-band__word { font-family: var(--display); font-weight: 800; font-variation-settings: "wdth" 112; font-size: clamp(3.25rem, 8.6vw, 9.5rem); line-height: 0.9; letter-spacing: -0.06em; color: var(--text); }
  .hm-band__word--fog { color: #c3c9d6; }
  .hm-band__card { position: relative; flex-shrink: 0; width: clamp(130px, 19vw, 280px); aspect-ratio: 4 / 5; border-radius: 24px; overflow: visible; transform: rotate(-7deg); }
  .hm-band__card img { border-radius: 24px; object-fit: cover; box-shadow: 0 30px 60px rgba(7,26,61,0.25); }
  .hm-band__btn { position: absolute; right: -14px; bottom: -14px; width: 56px; height: 56px; box-shadow: 0 10px 24px rgba(0,74,173,0.35); }
  @supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
      .hm-band__card { animation: hm-tilt linear both; animation-timeline: view(); animation-range: entry 10% cover 50%; }
      @keyframes hm-tilt { from { transform: rotate(-16deg) translateY(50px) scale(0.92); } to { transform: rotate(-5deg); } }
    }
  }
  .hm-band__caption { max-width: 54ch; margin: 2.5rem auto 0; text-align: center; font-size: 1rem; line-height: 1.65; color: var(--muted); }
  .hm-band__caption a { color: var(--brand); font-weight: 600; }

  /* Work */
  .hm-work { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
  .hm-case { display: flex; flex-direction: column; padding: 0.75rem 0.75rem 1.25rem; border-radius: 26px; background: var(--mist); color: var(--text); text-decoration: none; transition: background-color 200ms; }
  .hm-case__logo { display: grid; place-items: center; aspect-ratio: 4 / 3; border-radius: 18px; background: #fff; margin-bottom: 1.125rem; }
  .hm-case__logo img { width: 52%; height: auto; max-height: 70%; object-fit: contain; }
  .hm-case__meta { font-size: 0.8125rem; color: var(--muted); padding: 0 0.5rem; }
  .hm-case h3 { font-family: var(--display); font-weight: 600; font-size: 1.5rem; letter-spacing: -0.035em; margin: 0.25rem 0 0.5rem; padding: 0 0.5rem; }
  .hm-case p { font-size: 0.875rem; line-height: 1.55; color: var(--muted); padding: 0 0.5rem; flex: 1; }
  .hm-case__foot { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; margin-top: 1.25rem; padding: 0 0.5rem; }
  .hm-case__tags { display: flex; flex-wrap: wrap; gap: 0.375rem; }
  .hm-case__tags span { font-size: 0.75rem; font-weight: 600; padding: 0.25rem 0.625rem; border-radius: 999px; background: #fff; color: var(--brand); }
  .hm-case--cta { background: var(--brand); color: #fff; padding: 1.5rem; }
  .hm-case--cta p { color: rgba(255,255,255,0.78); padding: 0; }
  .hm-case--cta .hm-case__foot { padding: 0; font-weight: 600; font-size: 0.9375rem; }
  .hm-case__cta-big { font-family: var(--display); font-weight: 700; font-variation-settings: "wdth" 110; font-size: clamp(2rem, 3vw, 2.75rem); line-height: 0.95; letter-spacing: -0.05em; margin-bottom: 1rem; }
  @media (hover: hover) and (pointer: fine) { .hm-case:not(.hm-case--cta):hover { background: #e3e9f4; } }

  /* Process */
  .hm-process { margin: 0 12px; border-radius: 28px; background: var(--ink); color: #fff; padding: 6rem 0 5rem; overflow: hidden; }
  .hm-process__grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr) minmax(0, 1fr); align-items: center; gap: 2.5rem; margin-top: 3.5rem; }
  .hm-steps { list-style: none; display: flex; flex-direction: column; gap: 3rem; }
  .hm-steps li { position: relative; }
  .hm-steps__n { display: inline-grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.3); font-size: 0.8125rem; font-weight: 600; margin-bottom: 0.875rem; }
  .hm-steps h3 { font-family: var(--display); font-weight: 600; font-size: 1.25rem; letter-spacing: -0.025em; margin-bottom: 0.375rem; }
  .hm-steps p { font-size: 0.875rem; line-height: 1.6; color: rgba(255,255,255,0.62); max-width: 30ch; }
  .hm-steps--right { text-align: right; align-items: flex-end; }
  .hm-steps--right p { margin-left: auto; }
  .hm-steps li::after { content: ''; position: absolute; top: 16px; width: 2rem; height: 1px; background: rgba(255,255,255,0.22); }
  .hm-steps--left li::after { right: -2.5rem; }
  .hm-steps--right li::after { left: -2.5rem; }
  .hm-process__img { position: relative; }
  .hm-process__img::before { content: ''; position: absolute; inset: 10% 5%; background: radial-gradient(closest-side, rgba(61,123,255,0.45), transparent); filter: blur(20px); }
  .hm-process__img img { position: relative; width: 100%; height: auto; clip-path: inset(0 0 5.5% 0); }
  .hm-process__cta { display: flex; justify-content: center; margin-top: 3.5rem; }

  /* Numbers */
  .hm-bento { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr) minmax(0, 1.15fr); grid-template-rows: repeat(2, minmax(200px, auto)); gap: 12px; }
  .hm-bento > * { border-radius: 26px; padding: 1.75rem; display: flex; flex-direction: column; justify-content: space-between; gap: 1.5rem; }
  .hm-bento strong { font-family: var(--display); font-weight: 700; font-variation-settings: "wdth" 112; font-size: clamp(3rem, 6vw, 5.5rem); line-height: 0.9; letter-spacing: -0.06em; }
  .hm-bento p { font-size: 0.9375rem; line-height: 1.55; max-width: 28ch; }
  .hm-bento__a { grid-column: 1; grid-row: 1 / span 2; background: var(--brand); color: #fff; }
  .hm-bento__b { grid-column: 2; grid-row: 1; }
  .hm-bento__d { grid-column: 2; grid-row: 2; }
  .hm-bento__b strong { white-space: nowrap; font-size: clamp(2.75rem, 5vw, 4.5rem); }
  .hm-bento__a strong { font-size: clamp(5rem, 12vw, 10rem); }
  .hm-bento__a p { color: rgba(255,255,255,0.8); }
  .hm-bento__b, .hm-bento__d { background: var(--mist); }
  .hm-bento__b p, .hm-bento__d p { color: var(--muted); }
  .hm-bento__b strong, .hm-bento__d strong { color: var(--text); }
  .hm-bento__c { grid-column: 3; grid-row: 1 / span 2; position: relative; overflow: hidden; color: #fff; text-decoration: none; justify-content: flex-end !important; background: #000; }
  .hm-bento__c img { object-fit: cover; opacity: 0.85; }
  .hm-bento__c::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(7,26,61,0) 25%, rgba(7,26,61,0.75) 55%, rgba(7,26,61,0.95)); }
  .hm-bento__c-text { position: relative; z-index: 1; }
  .hm-bento__c-text p { margin-top: 0.75rem; color: rgba(255,255,255,0.82); }

  /* Journal */
  .hm-journal { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 2.5rem; align-items: start; }
  .hm-journal__feature { display: block; color: var(--text); text-decoration: none; }
  .hm-journal__body { display: block; }
  .hm-journal--single { grid-template-columns: minmax(0, 1fr); }
  .hm-journal--single .hm-journal__feature { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 3rem; align-items: center; }
  .hm-journal--single .hm-journal__img { margin-bottom: 0; }
  .hm-journal--single .hm-link { display: inline-block; margin-top: 1.25rem; }
  .hm-journal__img { position: relative; display: block; aspect-ratio: 16 / 10; border-radius: 24px; overflow: hidden; background: var(--mist); margin-bottom: 1.25rem; }
  .hm-journal__img img { object-fit: cover; transition: transform 500ms var(--ease-out); }
  .hm-journal__date { display: block; font-size: 0.8125rem; color: var(--muted); margin-bottom: 0.375rem; }
  .hm-journal__feature h3 { font-family: var(--display); font-weight: 600; font-size: clamp(1.375rem, 2.2vw, 1.875rem); letter-spacing: -0.035em; line-height: 1.15; margin-bottom: 0.625rem; }
  .hm-journal__feature p { font-size: 0.9375rem; line-height: 1.6; color: var(--muted); max-width: 60ch; }
  .hm-journal__list { list-style: none; display: flex; flex-direction: column; }
  .hm-journal__list li + li { border-top: 1px solid var(--border); }
  .hm-journal__list a { display: flex; align-items: center; gap: 1rem; padding: 1rem 0; color: var(--text); text-decoration: none; }
  .hm-journal__thumb { position: relative; flex-shrink: 0; width: 112px; aspect-ratio: 4 / 3; border-radius: 14px; overflow: hidden; background: var(--mist); }
  .hm-journal__thumb img { object-fit: cover; }
  .hm-journal__list strong { font-family: var(--display); font-weight: 600; font-size: 1.0625rem; line-height: 1.3; letter-spacing: -0.02em; }
  @media (hover: hover) and (pointer: fine) {
    .hm-journal__feature:hover .hm-journal__img img { transform: scale(1.03); }
    .hm-journal__list a:hover strong { color: var(--brand); }
  }

  /* FAQ */
  .hm-faq { display: grid; grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.3fr); gap: 3rem; align-items: start; }
  .hm-faq__side { display: flex; flex-direction: column; gap: 2rem; }
  .hm-faq__help { border-radius: 24px; padding: 1.5rem; color: #fff; background: linear-gradient(160deg, rgba(7,26,61,0.55), rgba(7,26,61,0.92)), url(/hero-poster.jpg) center / cover; max-width: 360px; }
  .hm-faq__help strong { display: block; font-family: var(--display); font-weight: 600; font-size: 1.375rem; letter-spacing: -0.03em; margin-bottom: 0.375rem; }
  .hm-faq__help p { font-size: 0.875rem; line-height: 1.55; color: rgba(255,255,255,0.78); margin-bottom: 1.25rem; }
  .hm-faq__list { display: flex; flex-direction: column; gap: 8px; }
  .hm-faq__list details { border-radius: 20px; background: var(--mist); transition: background-color 250ms var(--ease-out), color 250ms; }
  .hm-faq__list details[open] { background: var(--brand); color: #fff; }
  .hm-faq__list summary { list-style: none; display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1.125rem 1.25rem 1.125rem 1.5rem; cursor: pointer; font-weight: 600; font-size: 1rem; line-height: 1.4; }
  .hm-faq__list summary::-webkit-details-marker { display: none; }
  .hm-faq__plus { position: relative; flex-shrink: 0; width: 34px; height: 34px; border-radius: 50%; background: #fff; }
  .hm-faq__plus::before, .hm-faq__plus::after { content: ''; position: absolute; left: 50%; top: 50%; width: 12px; height: 2px; border-radius: 1px; background: var(--brand); transform: translate(-50%, -50%); transition: transform 300ms var(--ease-out); }
  .hm-faq__plus::after { transform: translate(-50%, -50%) rotate(90deg); }
  .hm-faq__list details[open] .hm-faq__plus::after { transform: translate(-50%, -50%) rotate(0deg); }
  .hm-faq__list details p { padding: 0 1.5rem 1.375rem; font-size: 0.9375rem; line-height: 1.65; max-width: 62ch; color: rgba(255,255,255,0.85); }

  /* Final CTA */
  .hm-cta { margin: 0 12px 6rem; border-radius: 28px; overflow: hidden; min-height: min(78svh, 720px); display: grid; place-items: center; text-align: center; color: #fff; padding: 4rem 1.5rem; background: linear-gradient(180deg, rgba(7,26,61,0.25), rgba(7,26,61,0.85)), url(/hero-poster.jpg) center / cover; }
  .hm-cta h2 { font-family: var(--display); font-weight: 600; font-size: clamp(2.5rem, 6.5vw, 6rem); line-height: 0.96; letter-spacing: -0.05em; margin-bottom: 2.25rem; text-wrap: balance; }
  .hm-cta h2 span { display: block; color: rgba(255,255,255,0.5); }

  @media (max-width: 1080px) {
    .hm-work { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .hm-case__logo { aspect-ratio: 16 / 9; }
    .hm-hero__card { width: 300px; }
  }

  @media (max-width: 900px) {
    .hm-wrap { padding-left: 1.25rem; padding-right: 1.25rem; }
    .hm-section { padding-top: 4rem; padding-bottom: 4rem; }
    .hm-hero { padding: calc(var(--nav-height) + 8px) 8px 0; }
    .hm-hero__frame { border-radius: 22px; min-height: calc(100svh - var(--nav-height) - 16px); }
    .hm-giant { padding: 1.25rem 1.125rem 0; white-space: normal; font-size: clamp(3.25rem, 18.5vw, 9rem); }
    .hm-giant__line { display: block; }
    .hm-hero__bottom { flex-direction: column; align-items: stretch; padding: 1.25rem 1.125rem 1.125rem; gap: 1.25rem; }
    .hm-hero__card { width: auto; }
    .hm-statement { grid-template-columns: minmax(0, 1fr); gap: 1.75rem; padding-top: 4.5rem; padding-bottom: 2rem; }
    .hm-fact { order: 2; display: flex; align-items: baseline; gap: 0.75rem; margin-top: 0; }
    .hm-fact strong { font-size: 1.5rem; margin-bottom: 0; white-space: nowrap; }
    .hm-svc { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); grid-template-rows: auto; }
    .hm-svc__feature { grid-column: 1 / -1; grid-row: auto; min-height: 440px; }
    .hm-svc__phone { width: 52%; right: -6%; bottom: -30%; }
    .hm-band__row { flex-direction: column; gap: 1.25rem; }
    .hm-band__word { font-size: clamp(3.5rem, 22vw, 8rem); }
    .hm-band__word--fog { align-self: flex-start; padding-left: 4vw; }
    .hm-band__word:not(.hm-band__word--fog) { align-self: flex-end; padding-right: 4vw; }
    .hm-band__card { width: 46vw; max-width: 240px; }
    .hm-process { margin: 0 8px; border-radius: 22px; padding: 4rem 0; }
    .hm-process__grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 2rem; }
    .hm-process__img { order: -1; grid-column: 1 / -1; max-width: 560px; margin: 0 auto; }
    .hm-steps, .hm-steps--right { text-align: left; align-items: stretch; gap: 1.75rem; }
    .hm-steps--right p { margin-left: 0; }
    .hm-steps li::after { display: none; }
    .hm-steps li { display: grid; grid-template-columns: 32px minmax(0, 1fr); column-gap: 0.875rem; }
    .hm-steps__n { grid-row: span 2; margin-bottom: 0; }
    .hm-bento { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); grid-template-rows: auto; }
    .hm-bento__a, .hm-bento__c { grid-row: auto; grid-column: 1 / -1; }
    .hm-bento__b { grid-column: 1; grid-row: auto; }
    .hm-bento__d { grid-column: 2; grid-row: auto; }
    .hm-bento__a { min-height: 240px; }
    .hm-bento__c { min-height: 320px; }
    .hm-journal { grid-template-columns: minmax(0, 1fr); }
    .hm-journal--single .hm-journal__feature { grid-template-columns: minmax(0, 1fr); gap: 1.25rem; }
    .hm-faq { grid-template-columns: minmax(0, 1fr); gap: 2rem; }
    .hm-faq__help { display: none; }
    .hm-cta { margin: 0 8px 4rem; border-radius: 22px; }
  }

  @media (max-width: 560px) {
    .hm-svc, .hm-work { grid-template-columns: minmax(0, 1fr); }
    .hm-bento > * { padding: 1.25rem; border-radius: 22px; }
    .hm-bento__b strong, .hm-bento__d strong { font-size: 2.125rem; }
    .hm-bento__b p, .hm-bento__d p { font-size: 0.8125rem; }
    .hm-process__grid { grid-template-columns: minmax(0, 1fr); }
    .hm-svc__card { flex-direction: row; align-items: center; gap: 1rem; padding: 1rem; border-radius: 22px; }
    .hm-svc__card h3 { font-size: 1.125rem; margin-bottom: 0.125rem; }
    .hm-svc__card p { min-height: 0; font-size: 0.8125rem; }
    .hm-svc__card .hm-svc__go { position: static; margin-left: auto; width: 40px; height: 40px; }
    .hm-svc__icon { width: 44px; height: 44px; }
    .hm-svc__feature { min-height: 400px; padding: 1.5rem; }
    .hm-svc__feature .hm-svc__go { left: 1.5rem; bottom: 1.5rem; }
    .hm-svc__phone { width: 60%; bottom: -24%; }
    .hm-btn { height: 48px; font-size: 0.875rem; }
    .hm-btn__dot { width: 36px; height: 36px; }
    .hm-actions .hm-btn { flex: 1 1 auto; justify-content: space-between; }
    .hm-actions .hm-btn--ghost { justify-content: center; }
  }

  @media (prefers-reduced-motion: reduce) {
    .hm-giant__line > span, .hm-hero__copy, .hm-hero__card { animation: none; }
    .hm-round, .hm-btn__dot, .hm-svc__phone { transition: none; }
  }
`;
