"use client";
import { useState } from "react";

/* An illustration of the product's floor plan. Every booking here is made up. */

type Booking = [start: number, end: number, name: string, people: number];
interface Table { id: string; seats: number; x: number; y: number; w: number; h: number; round?: boolean; bookings: Booking[] }

const t = (h: number, m = 0) => h * 60 + m;
const OPEN = t(17, 30);
const CLOSE = t(22, 30);

const TABLES: Table[] = [
  { id: "1", seats: 2, x: 20, y: 24, w: 84, h: 84, round: true, bookings: [[t(17, 45), t(19, 15), "Mia", 2], [t(19, 45), t(21, 15), "Theo", 2]] },
  { id: "2", seats: 2, x: 132, y: 24, w: 84, h: 84, round: true, bookings: [[t(18, 30), t(20), "Priya", 2], [t(20, 30), t(22), "Jack", 2]] },
  { id: "3", seats: 4, x: 252, y: 20, w: 92, h: 92, bookings: [[t(18), t(19, 30), "Olivia", 4], [t(20), t(21, 30), "Noah", 3]] },
  { id: "4", seats: 4, x: 372, y: 20, w: 92, h: 92, bookings: [[t(19), t(20, 30), "Sam", 4]] },
  { id: "5", seats: 6, x: 20, y: 156, w: 150, h: 88, bookings: [[t(18, 30), t(20, 15), "Amelia", 6]] },
  { id: "6", seats: 8, x: 206, y: 156, w: 176, h: 88, bookings: [[t(19, 30), t(21, 45), "Ruby", 8]] },
  { id: "7", seats: 2, x: 412, y: 160, w: 84, h: 84, round: true, bookings: [[t(18, 15), t(19, 45), "Leo", 2], [t(20, 15), t(21, 45), "Isla", 2]] },
];

const clock = (m: number) => `${((Math.floor(m / 60) + 11) % 12) + 1}:${String(m % 60).padStart(2, "0")} pm`;

function stateAt(table: Table, now: number) {
  const seated = table.bookings.find(([s, e]) => now >= s && now < e);
  if (seated) return { key: "seated", line: seated[2] } as const;
  const next = table.bookings.find(([s]) => s > now && s - now <= 30);
  if (next) return { key: "next", line: clock(next[0]).replace(" pm", "") } as const;
  return { key: "free", line: "Free" } as const;
}

export default function FloorNight() {
  const [now, setNow] = useState(t(19));
  const states = TABLES.map((table) => ({ table, ...stateAt(table, now) }));
  const seated = states.filter((s) => s.key === "seated");
  const people = seated.reduce((n, { table }) => n + (table.bookings.find(([s, e]) => now >= s && now < e)?.[3] ?? 0), 0);
  const summary = `${seated.length} of ${TABLES.length} tables seated, ${people} guests`;

  return (
    <div className="fln">
      <style>{`
        .fln { border-radius: 24px; background: rgba(255,255,255,0.06); box-shadow: inset 0 0 0 1px rgba(255,255,255,0.14); padding: 1.25rem; }
        .fln__top { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; flex-wrap: wrap; margin-bottom: 0.75rem; }
        .fln__time { font-family: var(--font-display); font-weight: 700; font-size: 2rem; letter-spacing: -0.045em; font-variant-numeric: tabular-nums; }
        .fln__sum { font-size: 0.875rem; color: rgba(255,255,255,0.75); font-variant-numeric: tabular-nums; }
        .fln svg { display: block; width: 100%; height: auto; }
        .fln rect { fill: transparent; stroke: rgba(255,255,255,0.32); stroke-width: 1.5; transition: fill 260ms var(--ease-out), stroke 260ms; }
        .fln text { fill: rgba(255,255,255,0.72); font-family: var(--font-body); text-anchor: middle; transition: fill 260ms; }
        .fln .fln__n { font-weight: 700; font-size: 19px; } .fln .fln__l { font-size: 14px; }
        .fln .is-seated rect { fill: #fff; stroke: #fff; } .fln .is-seated text { fill: var(--ink); }
        .fln .is-next rect { fill: rgba(255,196,92,0.16); stroke: #ffc45c; } .fln .is-next text { fill: #ffd995; }
        .fln__range { width: 100%; height: 44px; margin: 0.5rem 0 0; accent-color: #8fb4ff; cursor: pointer; }
        .fln__range:focus-visible { outline: 2px solid #8fb4ff; outline-offset: 2px; border-radius: 8px; }
        .fln__key { display: flex; flex-wrap: wrap; gap: 0.375rem 1.125rem; font-size: 0.8125rem; color: rgba(255,255,255,0.75); }
        .fln__key span { display: inline-flex; align-items: center; gap: 0.4375rem; }
        .fln__key i { width: 13px; height: 13px; border-radius: 4px; box-shadow: inset 0 0 0 1.5px rgba(255,255,255,0.4); }
        .fln__key .k-seated { background: #fff; } .fln__key .k-next { background: rgba(255,196,92,0.2); box-shadow: inset 0 0 0 1.5px #ffc45c; }
        .fln__note { margin-top: 0.75rem; font-size: 0.8125rem; color: rgba(255,255,255,0.62); }
        @media (prefers-reduced-motion: reduce) { .fln rect, .fln text { transition: none; } }
      `}</style>
      <div className="fln__top">
        <span className="fln__time">{clock(now)}</span>
        <span className="fln__sum">{summary}</span>
      </div>
      <svg viewBox="0 0 516 264" role="img" aria-label={`Floor plan at ${clock(now)}. ${states.map((s) => `Table ${s.table.id}: ${s.key === "seated" ? `seated, ${s.line}` : s.key === "next" ? `booked for ${s.line}` : "free"}`).join(". ")}.`}>
        {states.map(({ table: b, key, line }) => (
          <g key={b.id} className={`is-${key}`}>
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={b.round ? b.w / 2 : 12} />
            <text className="fln__n" x={b.x + b.w / 2} y={b.y + b.h / 2 - 3}>{b.id}</text>
            <text className="fln__l" x={b.x + b.w / 2} y={b.y + b.h / 2 + 16}>{line}</text>
          </g>
        ))}
      </svg>
      <input className="fln__range" type="range" min={OPEN} max={CLOSE} step={15} value={now} onChange={(e) => setNow(Number(e.target.value))} aria-label="Time of the evening" aria-valuetext={`${clock(now)}, ${summary}`} />
      <div className="fln__key" aria-hidden="true">
        <span><i className="k-seated" />Seated</span>
        <span><i className="k-next" />Arriving within 30 min</span>
        <span><i />Free</span>
      </div>
      <p className="fln__note">Drag the slider to move through the night. Sample bookings.</p>
    </div>
  );
}
