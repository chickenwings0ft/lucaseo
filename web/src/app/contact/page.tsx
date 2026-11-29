import type { Metadata } from "next";
import ServiceNav from "../components/ServiceNav";
import SiteFooter from "../components/SiteFooter";
import EnContactSection from "../components/EnContactSection";

export const metadata: Metadata = {
  title: "Contact Lucaseo — Free Marketing Audit | Gold Coast",
  description: "Get a free marketing audit from Lucaseo. Tell us your situation and we'll tell you exactly where you're losing customers online. Response within 24h.",
  alternates: { canonical: "https://lucaseo.com/contact" },
};

export default function ContactPage() {
  return (
    <>
      <ServiceNav locale="en" />
      <section className="k-hero k-hero--light">
        <div className="k-hero__frame" style={{ minHeight: "min(58svh, 520px)" }}>
          <span className="k-hero__label">Free consultation · Reply within 24h</span>
          <h1>
            Let’s talk about
            <em>your business.</em>
          </h1>
          <div className="k-hero__row">
            <p className="k-hero__lead">Tell me where you are and what you want to achieve. I’ll analyse your situation and tell you exactly where you’re losing customers online.</p>
            <a href="#contact" className="k-btn">
              Go to the form
              <span className="k-btn__dot" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" style={{ transform: "rotate(90deg)" }}><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
            </a>
          </div>
        </div>
      </section>

      <EnContactSection />

      <SiteFooter locale="en" />
    </>
  );
}
