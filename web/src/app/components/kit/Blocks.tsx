import { Icon, KBtn, type IconName } from "./Icons";

/* Reusable page sections built on kit.css. Server components, no client JS. */

function Heading({ label, title, muted, sub }: { label?: string; title: string; muted?: string; sub?: string }) {
  return (
    <div className="k-head">
      <div>
        {label && <span className="k-label">{label}</span>}
        <h2 className="k-h2">
          {title}
          {muted && <span> {muted}</span>}
        </h2>
      </div>
      {sub && <p>{sub}</p>}
    </div>
  );
}

/** The problem: big statement on the left, the usual failure points on a dark card on the right. */
export function ProblemBlock({
  label = "The problem",
  title,
  muted,
  body,
  listTitle,
  items,
  footnote,
}: {
  label?: string;
  title: string;
  muted?: string;
  body: string;
  listTitle: string;
  items: string[];
  footnote?: React.ReactNode;
}) {
  return (
    <section className="k-wrap k-section">
      <div className="kb-problem">
        <div>
          <span className="k-label">{label}</span>
          <h2 className="k-h2">
            {title}
            {muted && <span> {muted}</span>}
          </h2>
          <p className="k-lead" style={{ marginTop: "1.5rem" }}>
            {body}
          </p>
          {footnote && <div className="kb-problem__foot">{footnote}</div>}
        </div>
        <div className="kb-problem__card k-reveal">
          <h3>{listTitle}</h3>
          <ul>
            {items.map((it) => (
              <li key={it}>
                <span className="kb-x" aria-hidden="true" />
                {it}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export interface Feature {
  icon: IconName;
  meta?: string;
  title: string;
  text: string;
}

/** Feature bento: first card is the large brand card, the rest are quiet mist cards. */
export function FeatureBento({ label, title, muted, sub, items }: { label?: string; title: string; muted?: string; sub?: string; items: Feature[] }) {
  return (
    <section className="k-wrap k-section">
      <Heading label={label} title={title} muted={muted} sub={sub} />
      <div className={`kb-bento kb-bento--${items.length}`}>
        {items.map((f, i) => (
          <article key={f.title} className={`k-card k-reveal${i === 0 ? " k-card--brand kb-bento__lead" : ""}`}>
            {i === 0 && (
              <span className="kb-bento__art">
                <Icon name={f.icon} size={220} />
              </span>
            )}
            <span className="k-icon">
              <Icon name={f.icon} />
            </span>
            <div style={{ marginTop: "auto" }}>
              {f.meta && <div className="k-card__meta">{f.meta}</div>}
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/** Before / after comparison cards. */
export function BeforeAfter({
  label,
  title,
  muted,
  sub,
  cases,
}: {
  label?: string;
  title: string;
  muted?: string;
  sub?: string;
  cases: { tag: string; title: string; before: string; after: string }[];
}) {
  return (
    <section className="k-band">
      <div className="k-wrap k-section k-on-dark">
        <Heading label={label} title={title} muted={muted} sub={sub} />
        <div className="k-grid k-grid--2">
          {cases.map((c) => (
            <article key={c.title} className="kb-ba k-reveal">
              <div className="kb-ba__top">
                <span className="kb-ba__tag">{c.tag}</span>
                <h3>{c.title}</h3>
              </div>
              <div className="kb-ba__row">
                <span>Before</span>
                <p>{c.before}</p>
              </div>
              <div className="kb-ba__row kb-ba__row--after">
                <span>After</span>
                <p>{c.after}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export interface Tier {
  name: string;
  price: string;
  unit?: string;
  note: string;
  extra?: string;
}

/** Three pricing tiers; the middle one is highlighted. */
export function PricingTiers({ label = "Investment", title, muted, sub, tiers, cta = "Ask about this plan" }: { label?: string; title: string; muted?: string; sub?: string; tiers: Tier[]; cta?: string }) {
  return (
    <section className="k-wrap k-section">
      <Heading label={label} title={title} muted={muted} sub={sub} />
      <div className="kb-tiers">
        {tiers.map((t, i) => {
          const featured = tiers.length === 3 && i === 1;
          return (
            <article key={t.name} className={`kb-tier k-reveal${featured ? " kb-tier--featured" : ""}`}>
              <div className="kb-tier__head">
                <h3>{t.name}</h3>
                {featured && <span className="kb-tier__badge">Recommended</span>}
              </div>
              <div className="kb-tier__price">
                {t.price}
                {t.unit && <small>{t.unit}</small>}
              </div>
              {t.extra && <div className="kb-tier__extra">{t.extra}</div>}
              <p>{t.note}</p>
              <div className="kb-tier__cta">
                <KBtn href="/#contact" variant={featured ? "light" : undefined}>
                  {cta}
                </KBtn>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/** A cloud of tool / platform names. */
export function ChipCloud({ label, title, muted, sub, items }: { label?: string; title: string; muted?: string; sub?: string; items: string[] }) {
  return (
    <section className="k-wrap k-section">
      <Heading label={label} title={title} muted={muted} sub={sub} />
      <ul className="kb-chips k-reveal">
        {items.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </ul>
    </section>
  );
}

/** Two big numbers side by side. */
export function StatPair({ items }: { items: { value: string; title: string; text: string; tone?: "dark" | "brand" }[] }) {
  return (
    <div className="k-grid k-grid--2">
      {items.map((s) => (
        <div key={s.title} className={`k-card k-card--${s.tone ?? "dark"} k-reveal kb-stat`}>
          <div className="k-stat">{s.value}</div>
          <div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
