"use client";
import { useState } from "react";

export default function EnContactSection() {
  const [formState, setFormState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: fd.get("name"),
      company: fd.get("company"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      preference: fd.get("preference"),
      goal: fd.get("goal"),
      message: fd.get("message"),
    };
    setFormState("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setFormState("done");
        form.reset();
      } else {
        setFormState("error");
      }
    } catch {
      setFormState("error");
    }
  }

  const goals = ["Rank higher on Google", "Get customers with Ads", "Improve my social media", "Build a new website", "Automate processes with AI", "Not sure yet. Need guidance"];

  return (
    <section id="contact" className="ecx">
      <style>{`
        .ecx { padding: 6rem 12px; }
        .ecx__panel { max-width: 1280px; margin: 0 auto; display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.2fr); gap: 3rem 4rem; align-items: start; padding: 0 2rem; }
        .ecx__side { position: sticky; top: 96px; }
        .ecx__side .k-h2 { margin-bottom: 1.25rem; }
        .ecx__side .k-checks { margin: 2rem 0; }
        .ecx__direct { display: flex; align-items: center; gap: 1rem; padding: 1rem 1.25rem 1rem 1rem; border-radius: 20px; background: var(--mist); text-decoration: none; color: var(--text); max-width: 360px; transition: background-color 200ms; }
        .ecx__direct-ic { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 12px; background: #fff; color: var(--brand); flex-shrink: 0; }
        .ecx__direct small { display: block; font-size: 0.75rem; color: var(--muted); }
        .ecx__direct strong { font-weight: 600; font-size: 0.9375rem; }
        @media (hover: hover) and (pointer: fine) { .ecx__direct:hover { background: var(--mist-deep); } }
        .ecx__form { position: relative; display: flex; flex-direction: column; gap: 1.125rem; padding: 2.25rem; border-radius: var(--radius-2xl); background: #fff; box-shadow: inset 0 0 0 1px var(--border), 0 40px 80px rgba(7,26,61,0.08); }
        .ecx__row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .ecx__f { display: flex; flex-direction: column; gap: 0.5rem; min-width: 0; border: 0; padding: 0; margin: 0; }
        .ecx__f > label, .ecx__f > legend { font-size: 0.8125rem; font-weight: 600; color: var(--text); padding: 0; }
        .ecx__f input, .ecx__f textarea { width: 100%; height: 52px; padding: 0 1rem; border-radius: 14px; border: 0; background: var(--mist); box-shadow: inset 0 0 0 1px transparent; font-family: var(--font-body); font-size: 0.9375rem; color: var(--text); outline: none; transition: box-shadow 200ms, background-color 200ms; appearance: none; }
        .ecx__f textarea { height: 120px; padding: 0.875rem 1rem; resize: vertical; line-height: 1.55; }
        .ecx__f input::placeholder, .ecx__f textarea::placeholder { color: #8a93a8; }
        .ecx__f input:hover, .ecx__f textarea:hover { background: var(--mist-deep); }
        .ecx__f input:focus, .ecx__f textarea:focus { background: #fff; box-shadow: inset 0 0 0 1.5px var(--brand), 0 0 0 4px rgba(0,74,173,0.12); }
        .ecx__chips { display: flex; flex-wrap: wrap; gap: 0.5rem; }
        .ecx__chip { position: relative; }
        .ecx__chip input { position: absolute; opacity: 0; pointer-events: none; }
        .ecx__chip span { display: inline-flex; align-items: center; height: 38px; padding: 0 0.875rem; border-radius: 999px; background: var(--mist); font-size: 0.8125rem; font-weight: 500; color: var(--text); cursor: pointer; transition: background-color 200ms, color 200ms, transform 160ms var(--ease-out); user-select: none; }
        .ecx__chip span:active { transform: scale(0.96); }
        .ecx__chip input:checked + span { background: var(--ink); color: #fff; }
        .ecx__chip input:focus-visible + span { outline: 2px solid var(--signal); outline-offset: 2px; }
        @media (hover: hover) and (pointer: fine) { .ecx__chip input:not(:checked) + span:hover { background: var(--mist-deep); } }
        .ecx__note { font-size: 0.8125rem; color: var(--muted); line-height: 1.55; }
        .ecx__err { font-size: 0.875rem; color: var(--error); }
        .ecx__submit { width: 100%; height: 58px; justify-content: space-between; font-size: 1rem; }
        .ecx__submit[disabled] { opacity: 0.7; cursor: progress; }
        .ecx__done { padding: 3rem 2.25rem; border-radius: var(--radius-2xl); background: var(--ink); color: #fff; text-align: left; }
        .ecx__done-ic { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%; background: #4dff9a; color: var(--ink); margin-bottom: 1.5rem; animation: k-rise 600ms var(--ease-out) both; }
        .ecx__done h3 { font-family: var(--font-display); font-weight: 600; font-size: 2rem; letter-spacing: -0.04em; margin-bottom: 0.5rem; }
        .ecx__done p { color: rgba(255,255,255,0.75); line-height: 1.6; }
        @media (max-width: 900px) {
          .ecx { padding: 4rem 8px; }
          .ecx__panel { grid-template-columns: minmax(0, 1fr); padding: 0 1.25rem; gap: 2rem; }
          .ecx__side { position: static; }
          .ecx__form { padding: 1.5rem 1.25rem; border-radius: 24px; }
        }
        @media (max-width: 560px) { .ecx__row { grid-template-columns: minmax(0, 1fr); } }
      `}</style>

      <div className="ecx__panel">
        <div className="ecx__side">
          <span className="k-label">Contact</span>
          <h2 className="k-h2">
            Ready to get
            <span>more customers?</span>
          </h2>
          <p className="k-lead">Tell me your situation, where you are and what you want to achieve. I’ll tell you what I see and where I’d start.</p>
          <ul className="k-checks">
            <li>Response in less than 24h</li>
            <li>Free first consultation</li>
            <li>No long contracts</li>
          </ul>
          <a className="ecx__direct" href="mailto:hola@lucaseo.com">
            <span className="ecx__direct-ic" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22"><path d="M3.5 6h17v12h-17V6ZM4 6.5l8 6.5 8-6.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
            <span>
              <small>Prefer email?</small>
              <strong>hola@lucaseo.com</strong>
            </span>
          </a>
        </div>

        <div aria-live="polite">
          {formState === "done" ? (
            <div className="ecx__done">
              <span className="ecx__done-ic" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <h3>Message received.</h3>
              <p>I’ll get back to you within 24h with an initial diagnosis of your situation.</p>
            </div>
          ) : (
            <form className="ecx__form" onSubmit={handleSubmit}>
              <div className="ecx__row">
                <div className="ecx__f">
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" name="name" placeholder="Your name" autoComplete="name" required />
                </div>
                <div className="ecx__f">
                  <label htmlFor="company">Business</label>
                  <input type="text" id="company" name="company" placeholder="Business name" autoComplete="organization" />
                </div>
              </div>
              <div className="ecx__row">
                <div className="ecx__f">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" placeholder="you@email.com" autoComplete="email" required />
                </div>
                <div className="ecx__f">
                  <label htmlFor="phone">Phone</label>
                  <input type="tel" id="phone" name="phone" placeholder="+61 400 000 000" autoComplete="tel" />
                </div>
              </div>
              <fieldset className="ecx__f">
                <legend>How would you prefer I contact you?</legend>
                <div className="ecx__chips">
                  <label className="ecx__chip">
                    <input type="radio" name="preference" value="Email" defaultChecked />
                    <span>By email</span>
                  </label>
                  <label className="ecx__chip">
                    <input type="radio" name="preference" value="Phone" />
                    <span>By phone</span>
                  </label>
                </div>
              </fieldset>
              <fieldset className="ecx__f">
                <legend>What do you want to achieve?</legend>
                <div className="ecx__chips">
                  {goals.map((g) => (
                    <label key={g} className="ecx__chip">
                      <input type="radio" name="goal" value={g} />
                      <span>{g}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="ecx__f">
                <label htmlFor="message">Tell me a bit about your business</label>
                <textarea id="message" name="message" placeholder="What do you do? What’s your biggest challenge? What would you like to achieve?" />
              </div>
              {formState === "error" && <p className="ecx__err">Something went wrong. Please try again or email hola@lucaseo.com directly.</p>}
              <p className="ecx__note">Your details are yours. I don’t sell them, I don’t rent them, and I won’t spam your inbox.</p>
              <button type="submit" className="k-btn k-btn--brand ecx__submit" disabled={formState === "sending"}>
                {formState === "sending" ? "Sending…" : "Talk to Lucaseo"}
                <span className="k-btn__dot" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="20" height="20"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
