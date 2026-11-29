import Link from "next/link";
import Image from "next/image";
import type { BlogListItem } from "@/lib/blog";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" });
}

const catLabel: Record<string, string> = { seo: "SEO", sem: "Ads", ai: "AI", social: "Social", marketing: "Marketing" };

/** Article card: image inset in a mist card, meta row, title and a round arrow that turns on hover. */
export default function BlogCard({ post, featured = false }: { post: BlogListItem; featured?: boolean }) {
  return (
    <Link href={`/blog/${post.slug}`} className={`bcard${featured ? " bcard--featured" : ""}`}>
      <style>{`
        .bcard { display: flex; flex-direction: column; padding: 0.75rem 0.75rem 1.5rem; border-radius: var(--radius-xl); background: var(--mist); color: var(--text); text-decoration: none; transition: background-color 250ms; }
        .bcard__img { position: relative; display: block; aspect-ratio: 16 / 10; border-radius: 18px; overflow: hidden; background: #fff; }
        .bcard__img img { object-fit: cover; transition: transform 700ms var(--ease-out); }
        .bcard__body { display: flex; flex-direction: column; flex: 1; padding: 1.25rem 0.75rem 0; }
        .bcard__meta { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; font-size: 0.8125rem; color: var(--muted); margin-bottom: 0.75rem; }
        .bcard__cat { font-size: 0.75rem; font-weight: 600; padding: 0.2rem 0.6rem; border-radius: 999px; background: #fff; color: var(--brand); }
        .bcard__title { font-family: var(--font-display); font-weight: 600; font-size: 1.25rem; line-height: 1.2; letter-spacing: -0.03em; margin-bottom: 0.625rem; text-wrap: balance; }
        .bcard__excerpt { font-size: 0.9375rem; color: var(--muted); line-height: 1.6; flex: 1; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
        .bcard__foot { display: flex; align-items: center; justify-content: space-between; margin-top: 1.25rem; font-size: 0.875rem; font-weight: 600; color: var(--brand); }
        .bcard__go { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--brand); color: #fff; transition: transform 300ms var(--ease-out); }
        .bcard--featured { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 1rem; padding: 0.75rem; }
        .bcard--featured .bcard__img { aspect-ratio: auto; min-height: 380px; }
        .bcard--featured .bcard__body { padding: 1.75rem 1.5rem 1.25rem 1rem; justify-content: center; }
        .bcard--featured .bcard__title { font-size: clamp(1.625rem, 2.8vw, 2.375rem); line-height: 1.08; letter-spacing: -0.04em; }
        .bcard--featured .bcard__excerpt { flex: 0; -webkit-line-clamp: 4; }
        @media (hover: hover) and (pointer: fine) {
          .bcard:hover { background: var(--mist-deep); }
          .bcard:hover .bcard__img img { transform: scale(1.04); }
          .bcard:hover .bcard__go { transform: rotate(45deg); }
        }
        @media (max-width: 760px) {
          .bcard--featured { grid-template-columns: minmax(0, 1fr); }
          .bcard--featured .bcard__img { min-height: 0; aspect-ratio: 16 / 10; }
          .bcard--featured .bcard__body { padding: 1.25rem 0.75rem 0.75rem; }
        }
      `}</style>
      <span className="bcard__img">
        <Image src={post.headerImage.url} alt={post.headerImageAlt} fill sizes={featured ? "(min-width: 760px) 55vw, 100vw" : "(min-width: 860px) 33vw, 100vw"} />
      </span>
      <span className="bcard__body">
        <span className="bcard__meta">
          {post.categories?.slice(0, 2).map((c) => (
            <span key={c} className="bcard__cat">
              {catLabel[c] ?? c}
            </span>
          ))}
          <span>{formatDate(post.publishedAt)}</span>
        </span>
        <h2 className="bcard__title">{post.title}</h2>
        <span className="bcard__excerpt">{post.excerpt}</span>
        <span className="bcard__foot">
          Read article
          <span className="bcard__go" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </span>
      </span>
    </Link>
  );
}
