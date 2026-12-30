"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "../../components/kit/Icons";

/* Two same-origin frames of the real booking app (built from the Delta Pala project into
   /public/booking-demo). The staff frame holds an in-memory database; the guest frame uses it.
   Nothing typed here leaves the visitor's browser. */

type Side = "guest" | "staff";
type Notice = { side: Side; text: string } | null;

const SRC = "/booking-demo/index.html";
const BOOK_URL = "https://calendly.com/lucaseo/30min?back=1";
const LABEL: Record<Side, string> = { guest: "Guest's phone", staff: "Restaurant's screen" };
const GUEST_NEWS: Record<string, string> = {
  reservar: "Your booking is on the restaurant's screen",
  cambiar: "The restaurant can see your change",
  cancelar: "The restaurant can see you cancelled",
  esperar: "You're on the restaurant's waitlist",
  evento: "Your event booking is on the restaurant's screen",
};

export default function DemoStage() {
  const [side, setSide] = useState<Side>("guest");
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [notice, setNotice] = useState<Notice>(null);
  const [run, setRun] = useState(0);
  const guest = useRef<HTMLIFrameElement>(null);
  const staff = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const send = (to: Side, data: object) => (to === "guest" ? guest : staff).current?.contentWindow?.postMessage(data, window.location.origin);
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || typeof e.data?.dp !== "string") return;
      const { dp, de, accion, ruta } = e.data;
      if (dp === "lista") setState("ready");
      if (dp === "error") setState("error");
      if (dp === "cambio") {
        send(de === "guest" ? "staff" : "guest", { dp: "refresca" });
        if (de === "guest" && GUEST_NEWS[accion]) setNotice({ side: "staff", text: GUEST_NEWS[accion] });
      }
      if (dp === "abre") {
        send("guest", { dp: "abre", ruta });
        setSide("guest");
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    if (!notice) return;
    const id = setTimeout(() => setNotice(null), 7000);
    return () => clearTimeout(id);
  }, [notice]);

  function show(next: Side) {
    setSide(next);
    if (notice?.side === next) setNotice(null);
  }
  function restart() {
    delete (window as unknown as { __dpMotor?: unknown }).__dpMotor;
    setState("loading");
    setNotice(null);
    setSide("guest");
    setRun((n) => n + 1);
  }

  return (
    <main className="bd">
      <style>{`
        .bd { height: 100dvh; display: grid; grid-template-rows: auto auto minmax(0, 1fr); background: var(--mist); color: var(--ink); }
        .bd__bar { display: flex; align-items: center; gap: 1rem; padding: 0.625rem 1rem; background: #fff; border-bottom: 1px solid var(--border); }
        .bd__home { display: flex; align-items: center; min-height: 44px; }
        .bd__home img { width: auto; height: 28px; }
        .bd h1 { font-family: var(--font-display); font-weight: 600; font-size: 1.0625rem; letter-spacing: -0.03em; line-height: 1.2; }
        .bd__actions { margin-left: auto; display: flex; align-items: center; gap: 0.5rem; }
        .bd__reset { min-height: 44px; padding: 0 0.875rem; border: 0; border-radius: 999px; background: none; color: var(--ink); font: inherit; font-size: 0.9375rem; font-weight: 600; cursor: pointer; }
        .bd__reset:hover { background: var(--mist); }
        .bd__help { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 0.625rem 1rem; font-size: 0.875rem; line-height: 1.5; color: var(--muted); }
        .bd__help strong { color: var(--ink); font-weight: 600; }
        .bd__tabs { display: none; }
        .bd__stage { position: relative; min-height: 0; display: grid; grid-template-columns: 392px minmax(0, 1fr); gap: 12px; padding: 0 12px 12px; }
        .bd__pane { min-width: 0; min-height: 0; display: flex; border-radius: 20px; overflow: hidden; background: #f3f6fc; border: 1px solid var(--border); }
        .bd__pane--guest { border: 8px solid var(--ink); border-radius: 34px; }
        .bd iframe { flex: 1; width: 100%; height: 100%; border: 0; opacity: 0; transition: opacity 250ms var(--ease-out); }
        .bd--ready iframe { opacity: 1; }
        .bd__load { position: absolute; inset: 0 12px 12px; display: grid; place-content: center; justify-items: center; gap: 0.75rem; padding: 1.5rem; text-align: center; pointer-events: none; }
        .bd__load p:first-of-type { font-family: var(--font-display); font-weight: 600; font-size: 1.5rem; letter-spacing: -0.035em; }
        .bd__load p + p { color: var(--muted); max-width: 36ch; line-height: 1.55; }
        .bd__track { width: 180px; height: 4px; border-radius: 4px; overflow: hidden; background: var(--mist-deep); }
        .bd__track::after { content: ''; display: block; width: 40%; height: 100%; border-radius: 4px; background: var(--brand); animation: bd-run 1.2s ease-in-out infinite alternate; }
        @keyframes bd-run { from { transform: translateX(0); } to { transform: translateX(150%); } }
        .bd__news { position: fixed; z-index: 5; left: 50%; bottom: 28px; translate: -50% 0; display: flex; align-items: center; gap: 1rem; width: max-content; max-width: calc(100vw - 24px); padding: 0.75rem 0.875rem 0.75rem 1.25rem; border-radius: 16px; background: var(--ink); color: #fff; font-size: 0.9375rem; font-weight: 600; box-shadow: 0 16px 40px rgba(7,26,61,0.3); }
        .bd__news button { min-height: 40px; padding: 0 1rem; border: 0; border-radius: 999px; background: #fff; color: var(--ink); font: inherit; cursor: pointer; }
        @media (min-width: 1200px) { .bd__news button { display: none; } .bd__news { padding-right: 1.25rem; } }
        @media (max-width: 1199px) {
          .bd__help span { display: none; }
          .bd__tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; width: 100%; max-width: 460px; margin: 0 auto; padding: 4px; border-radius: 999px; background: var(--mist-deep); }
          .bd__tabs button { min-height: 44px; border: 0; border-radius: 999px; background: none; color: var(--ink); font: inherit; font-weight: 600; cursor: pointer; }
          .bd__tabs [aria-pressed="true"] { background: #fff; box-shadow: 0 1px 4px rgba(7,26,61,0.16); }
          .bd__stage { grid-template-columns: minmax(0, 1fr); }
          .bd__pane { grid-area: 1 / 1; }
          .bd__pane--guest { width: min(100%, 460px); margin: 0 auto; }
          .bd__pane[data-off="true"] { visibility: hidden; }
          .bd__news { bottom: 84px; }
        }
        @media (max-width: 640px) {
          .bd__bar { padding: 0.5rem 0.75rem; gap: 0.625rem; }
          .bd__bar h1 { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
          .bd__help { padding: 0.5rem 0.75rem; }
          .bd__stage { padding: 0; } .bd__pane, .bd__pane--guest { width: 100%; border: 0; border-radius: 0; }
          .bd__reset { padding: 0 0.625rem; }
        }
        @media (prefers-reduced-motion: reduce) { .bd__track::after { animation: none; width: 100%; } .bd iframe { transition: none; } }
      `}</style>

      <header className="bd__bar">
        {/* Full page loads on the way in and out: session recording is off on this page only. */}
        <a href="/restaurant-booking-system" className="bd__home" aria-label="Back to the booking system page">
          <Image src="/logo-mark.png" alt="Lucaseo" width={56} height={56} loading="eager" />
        </a>
        <h1>Restaurant booking system demo</h1>
        <div className="bd__actions">
          <button type="button" className="bd__reset" onClick={restart}>Start over</button>
          <a href={BOOK_URL} target="_blank" rel="noopener noreferrer" className="k-btn">
            Talk to us
            <span className="k-btn__dot"><Arrow /></span>
          </a>
        </div>
      </header>

      <div className="bd__help">
        <span><strong>Book a table on the phone and it appears on the restaurant&apos;s screen.</strong> It&apos;s always 6:40 pm here, mid-service.</span>
        <span>Everything is made up, stays in your browser and disappears when you leave.</span>
        <div className="bd__tabs" role="group" aria-label="Choose a screen">
          {(["guest", "staff"] as const).map((s) => (
            <button key={s} type="button" aria-pressed={side === s} onClick={() => show(s)}>{LABEL[s]}</button>
          ))}
        </div>
      </div>

      <div data-clarity-mask="true" className={`bd__stage${state === "ready" ? " bd--ready" : ""}`} key={run}>
        <div className="bd__pane bd__pane--guest" data-off={side !== "guest"}>
          <iframe ref={guest} src={`${SRC}?v=guest`} title={LABEL.guest} />
        </div>
        <div className="bd__pane" data-off={side !== "staff"}>
          <iframe ref={staff} src={`${SRC}?v=staff`} title={LABEL.staff} />
        </div>
        {state !== "ready" && (
          <div className="bd__load" role="status">
            {state === "loading" ? (
              <>
                <p>Opening the restaurant</p>
                <p>The first time takes a few seconds. Use any made-up details you like.</p>
                <span className="bd__track" />
              </>
            ) : (
              <>
                <p>The demo couldn&apos;t open</p>
                <p>Press Start over, or try a recent version of Chrome, Safari, Edge or Firefox.</p>
              </>
            )}
          </div>
        )}
      </div>

      {notice && (
        <div className="bd__news" role="status">
          {notice.text}
          <button type="button" onClick={() => show(notice.side)}>See it</button>
        </div>
      )}
    </main>
  );
}
