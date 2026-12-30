import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ServiceNav from "../components/ServiceNav";
import SiteFooter from "../components/SiteFooter";
import FaqSection from "../components/FaqSection";
import PrefillQuoteButton from "../components/PrefillQuoteButton";
import { Arrow } from "../components/kit/Icons";
import { breadcrumbSchema, organizationSchema } from "@/lib/schema";
import FloorNight from "./FloorNight";

const PAGE_URL = "https://lucaseo.com/restaurant-booking-system";
const TITLE = "Restaurant Booking System Gold Coast | Delta Pala by Lucaseo";
const DESCRIPTION =
  "Online table bookings, a live floor plan, waitlist and guest history in one system. Set up for your Gold Coast restaurant by Lucaseo. Book a demo.";
const DEMO_MESSAGE = "I'd like a demo of the Delta Pala booking system for my restaurant.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, type: "website" },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Restaurant booking system",
  name: "Delta Pala restaurant booking system",
  description: DESCRIPTION,
  url: PAGE_URL,
  provider: organizationSchema,
  areaServed: { "@type": "Place", name: "Gold Coast, Queensland, Australia" },
};

const service = [
  { title: "Floor plan", text: "Draw your rooms, drag tables into place and see who is seated, who is due and what is free." },
  { title: "Bookings", text: "The same bookings as a list, a table timeline, a week or a month. Search by name, phone or booking code." },
  { title: "Waitlist", text: "Guests join when a day is full. When a table that fits opens up, it shows next to their name." },
  { title: "Guests", text: "Visits, no-shows, allergies and notes, saved from every booking." },
  { title: "Shifts and closures", text: "Set lunch and dinner, seats per shift, public holidays and private events." },
  { title: "Reports", text: "Covers, occupancy, no-show rate and booking channel. Export to CSV." },
];

const roles = [
  { role: "Owner", can: "Everything, including who has access" },
  { role: "Manager", can: "Everything except changing access" },
  { role: "Host", can: "Bookings, guests, floor plan and waitlist" },
  { role: "Floor staff", can: "See the service, seat and finish tables. Guest phone numbers and emails stay hidden" },
];

const setup = [
  { title: "We map your restaurant", text: "Rooms, tables, shifts and the rules you already use for large groups and late changes." },
  { title: "We put it where guests look", text: "A booking link for your website, Instagram and Google Business Profile." },
  { title: "Your team tries it first", text: "Everyone gets their own login and practises before you take the first real booking." },
];

const faqs = [
  { q: "How much does it cost?", a: "It depends on your restaurant and how much setup you need. You get a written price after the demo, before you commit to anything." },
  { q: "Can two guests book the same table at the same time?", a: "No. If two people confirm at the same moment, the first one gets the table and the second is told that time has just filled up." },
  { q: "Can guests change or cancel without calling?", a: "Yes. Each booking has its own private link to change or cancel it, up to the cut-off you choose. After that, they are asked to call you." },
  { q: "Does it take deposits or card payments?", a: "Not today. It doesn't charge guests or store card details, and it isn't connected to a POS." },
  { q: "What language is it in?", a: "Your guests can book in English or Spanish. The live demo shows the staff screens in English, but the system itself still has them in Spanish, so ask us about English before you decide." },
  { q: "Do I need a new website?", a: "No. You can link to your booking page from the site you already have. If you want a new site too, we can build it.", citeLink: { text: "See web design", href: "/web" } },
];

function DemoButton({ light, children }: { light?: boolean; children: React.ReactNode }) {
  return (
    <PrefillQuoteButton message={DEMO_MESSAGE} className={`k-btn${light ? " k-btn--light" : ""}`}>
      {children}
      <span className="k-btn__dot"><Arrow /></span>
    </PrefillQuoteButton>
  );
}

export default function RestaurantBookingSystemPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "https://lucaseo.com" }, { name: "Restaurant booking system", url: PAGE_URL }])) }} />
      <style>{`
        .rb-hero { margin: calc(var(--nav-height) + 12px) 12px 0; border-radius: 28px; background: var(--brand); color: #fff; }
        .rb-hero__in { max-width: 1280px; margin: 0 auto; padding: 3.5rem 2.5rem; min-height: min(84svh, 780px); display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr); gap: 3rem 4rem; align-items: center; }
        .rb-hero__logo { width: 104px; height: auto; margin-bottom: 2.25rem; filter: brightness(0) invert(1); }
        .rb-hero h1 { font-family: var(--font-display); font-weight: 700; font-size: clamp(2.5rem, 5vw, 4.75rem); line-height: 0.98; letter-spacing: -0.05em; text-wrap: balance; }
        .rb-hero__lead { margin: 1.5rem 0 2rem; font-size: 1.0625rem; line-height: 1.65; color: rgba(255,255,255,0.86); max-width: 46ch; }
        .rb-guest { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1fr); gap: 3rem 6rem; align-items: center; }
        .rb-phone { justify-self: center; width: min(100%, 320px); border-radius: 40px; padding: 10px; background: var(--ink); box-shadow: 0 30px 70px rgba(7,26,61,0.22); }
        .rb-phone img { display: block; width: 100%; height: auto; border-radius: 31px; }
        .rb-guest .k-lead { margin: 1.5rem 0 2rem; }
        .rb-shot { margin: 0 0 3rem; border-radius: var(--radius-xl); overflow: hidden; border: 1px solid var(--border); }
        .rb-shot img { display: block; width: 100%; height: auto; }
        .rb-list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2.25rem 3rem; }
        .rb-list dt, .rb-steps h3 { font-family: var(--font-display); font-weight: 600; font-size: 1.25rem; letter-spacing: -0.03em; margin-bottom: 0.5rem; }
        .rb-list dd, .rb-steps p { font-size: 0.9375rem; line-height: 1.6; color: var(--muted); }
        .rb-roles { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: 3rem 5rem; align-items: start; }
        .rb-roles .k-lead { margin-top: 1.5rem; }
        .rb-roles dl > div { display: grid; grid-template-columns: 9rem minmax(0, 1fr); gap: 1rem; padding: 1.25rem 0; border-bottom: 1px solid rgba(255,255,255,0.16); }
        .rb-roles dl > div:first-child { padding-top: 0; }
        .rb-roles dt { font-weight: 700; } .rb-roles dd { color: rgba(255,255,255,0.76); line-height: 1.55; }
        .rb-steps { list-style: none; counter-reset: s; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 3rem; }
        .rb-steps li { counter-increment: s; }
        .rb-steps li::before { content: counter(s); display: block; font-family: var(--font-display); font-weight: 700; font-size: 3.25rem; line-height: 1; letter-spacing: -0.05em; color: var(--brand); margin-bottom: 1.25rem; }
        .rb-more { margin-top: 3rem; color: var(--muted); line-height: 1.7; } .rb-more a { color: var(--brand); font-weight: 600; }
        @media (max-width: 960px) {
          .rb-hero { margin: calc(var(--nav-height) + 8px) 8px 0; border-radius: 22px; }
          .rb-hero__in { grid-template-columns: minmax(0, 1fr); padding: 2.25rem 1.25rem 1.25rem; min-height: 0; }
          .rb-hero__logo { width: 84px; margin-bottom: 1.5rem; }
          .rb-guest, .rb-roles { grid-template-columns: minmax(0, 1fr); } .rb-phone { order: 2; width: min(100%, 280px); }
          .rb-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 640px) {
          .rb-list, .rb-steps { grid-template-columns: minmax(0, 1fr); gap: 1.75rem; }
          .rb-shot { overflow-x: auto; } .rb-shot img { width: 720px; max-width: none; }
          .rb-roles dl > div { grid-template-columns: minmax(0, 1fr); gap: 0.25rem; }
        }
      `}</style>
      <ServiceNav locale="en" />

      <main>
        <section className="rb-hero">
          <div className="rb-hero__in">
            <div>
              <Image className="rb-hero__logo" src="/booking/delta-pala.png" alt="Delta Pala" width={700} height={454} loading="eager" />
              <h1>The restaurant booking system that knows your floor</h1>
              <p className="rb-hero__lead">Guests book online and get a real table, not a request. Your team sees every table, every hour, on one screen. We set it up for your Gold Coast restaurant.</p>
              <div className="k-actions k-on-dark">
                <DemoButton light>Book a demo</DemoButton>
                {/* Plain links: the demo needs a full page load so session recording stays off there. */}
                <a href="/restaurant-booking-system/demo" className="k-btn k-btn--ghost">Try it yourself</a>
              </div>
            </div>
            <FloorNight />
          </div>
        </section>

        <section className="k-wrap k-section">
          <div className="rb-guest">
            <div className="rb-phone">
              <Image src="/booking/guest-page.webp" alt="Guest booking page on a phone: number of people, then a calendar with the available days" width={780} height={1688} sizes="320px" />
            </div>
            <div>
              <h2 className="k-h2">Booked in two steps, day or night</h2>
              <p className="k-lead">Guests pick a table time, then leave their details. They only see times you can actually seat.</p>
              <ul className="k-checks">
                <li>Works on any phone, with no app or account</li>
                <li>Checks table size, shift capacity and how long each booking lasts</li>
                <li>Lets guests change or cancel from their own private link</li>
                <li>Offers the waitlist when the day is full</li>
                <li>Confirms automatically, or waits for your approval</li>
              </ul>
              <div className="k-actions" style={{ marginTop: "2rem" }}>
                <a href="/restaurant-booking-system/demo" className="k-btn">
                  Book a pretend table
                  <span className="k-btn__dot"><Arrow /></span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="service" className="k-wrap k-section" style={{ scrollMarginTop: "80px" }}>
          <div className="k-head">
            <h2 className="k-h2">Your whole service in view</h2>
            <p>Each row is a table and each block is a booking. Tap a gap to fill it.</p>
          </div>
          <figure className="rb-shot" tabIndex={0} aria-label="Table timeline, scrollable">
            <Image src="/booking/table-timeline.webp" alt="Delta Pala table timeline with sample bookings placed by table and hour" width={2096} height={1250} sizes="(max-width: 640px) 720px, (max-width: 1280px) 94vw, 1216px" />
          </figure>
          <dl className="rb-list">
            {service.map((s) => (
              <div key={s.title}><dt>{s.title}</dt><dd>{s.text}</dd></div>
            ))}
          </dl>
        </section>

        <section className="k-band">
          <div className="k-wrap k-section k-on-dark rb-roles">
            <div>
              <h2 className="k-h2">Everyone sees what they need</h2>
              <p className="k-lead">Each person has their own login, and every change to a booking records who made it.</p>
            </div>
            <dl>
              {roles.map((r) => (
                <div key={r.role}><dt>{r.role}</dt><dd>{r.can}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section className="k-wrap k-section">
          <div className="k-head">
            <h2 className="k-h2">We set it up with you</h2>
            <DemoButton>Book a demo</DemoButton>
          </div>
          <ol className="rb-steps">
            {setup.map((s) => (
              <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>
            ))}
          </ol>
          <p className="rb-more">Need more people to find you first? See <Link href="/seo/restaurants">SEO for restaurants</Link> and <Link href="/nfc-review-cards">NFC review cards</Link>.</p>
        </section>

        <FaqSection topic="the booking system" faqs={faqs} title="Before you book a demo" />
      </main>
      <SiteFooter locale="en" />
    </>
  );
}
