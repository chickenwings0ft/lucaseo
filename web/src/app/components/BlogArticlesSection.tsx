import Link from "next/link";
import BlogCard from "./BlogCard";
import { getBlogPostsByCategory, type BlogCategory } from "@/lib/blog";

interface Props {
  category: BlogCategory;
  title?: string;
}

/** Renders nothing if there are no published posts in this category yet. */
export default async function BlogArticlesSection({ category, title = "Articles" }: Props) {
  const posts = await getBlogPostsByCategory(category);
  if (posts.length === 0) return null;

  return (
    <section className="k-wrap k-section">
      <style>{`
        .barts__grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
        @media (max-width: 900px) { .barts__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 600px) { .barts__grid { grid-template-columns: minmax(0, 1fr); } }
      `}</style>
      <div className="k-head">
        <div>
          <span className="k-label">From the blog</span>
          <h2 className="k-h2 k-h2--sm">{title}</h2>
        </div>
        <Link href="/blog" className="k-link">
          See all articles
        </Link>
      </div>
      <div className="barts__grid">
        {posts.slice(0, 3).map((post) => (
          <BlogCard key={post._id} post={post} />
        ))}
      </div>
    </section>
  );
}
