import type { Metadata } from "next";
import ServiceNav from "../components/ServiceNav";
import SiteFooter from "../components/SiteFooter";
import ServiceCta from "../components/ServiceCta";
import BlogCard from "../components/BlogCard";
import { getBlogPosts } from "@/lib/blog";
import { blogListSchema, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Digital Marketing Blog by Lucaseo",
  description: "Practical guides on SEO, Google Ads, web design and AI automation for Gold Coast businesses that want to grow.",
  alternates: { canonical: "https://lucaseo.com/blog" },
};

export const revalidate = 60;

export default async function BlogIndexPage() {
  const posts = await getBlogPosts();

  const blogJsonLd = blogListSchema(posts);
  const breadcrumbJsonLd = breadcrumbSchema([
    { name: "Home", url: "https://lucaseo.com" },
    { name: "Blog", url: "https://lucaseo.com/blog" },
  ]);

  return (
    <>
      <ServiceNav locale="en" />
      <section className="k-hero k-hero--light">
        <div className="k-hero__frame" style={{ minHeight: "min(62svh, 560px)" }}>
          <span className="k-hero__label">Blog · {posts.length} {posts.length === 1 ? "article" : "articles"}</span>
          <h1>
            Notes on getting found,
            <em>chosen and growing.</em>
          </h1>
          <div className="k-hero__row">
            <p className="k-hero__lead">Straight-talking guides on getting found on Google, running profitable ads, and using AI to grow your business.</p>
          </div>
        </div>
      </section>

      <section className="k-wrap k-section">
        <style>{`
          .blog-list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
          .blog-list > :first-child { grid-column: 1 / -1; }
          .blog-empty { text-align: center; color: var(--muted); padding: 3rem 0; }
          @media (max-width: 900px) { .blog-list { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
          @media (max-width: 600px) { .blog-list { grid-template-columns: minmax(0, 1fr); } }
        `}</style>
        {posts.length > 0 ? (
          <div className="blog-list">
            {posts.map((post, i) => (
              <BlogCard key={post._id} post={post} featured={i === 0} />
            ))}
          </div>
        ) : (
          <p className="blog-empty">New articles are on their way. Check back soon.</p>
        )}
      </section>

      <ServiceCta locale="en" />
      <SiteFooter locale="en" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
    </>
  );
}
