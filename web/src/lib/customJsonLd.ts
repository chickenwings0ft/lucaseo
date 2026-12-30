import type { BlogFaqItem } from "./blog";

/* Custom JSON-LD pasted into a blog post in Sanity.
 *
 * A FAQPage in it is not printed as-is: its questions are pulled out and shown
 * on the page through FaqSection, which prints its own FAQPage schema. That way
 * Google sees the questions on the page (required for FAQ markup) and the page
 * never carries two FAQPage blocks. Every other schema type is printed as written. */

type Node = Record<string, unknown>;

function isNode(v: unknown): v is Node {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function isFaqPage(n: Node): boolean {
  const t = n["@type"];
  return t === "FAQPage" || (Array.isArray(t) && t.includes("FAQPage"));
}

function text(v: unknown): string {
  if (typeof v === "string") return v.replace(/<[^>]+>/g, "").trim();
  if (Array.isArray(v)) return text(v[0]);
  if (isNode(v)) return text(v.text ?? v.name);
  return "";
}

function faqsFrom(n: Node): BlogFaqItem[] {
  const entities = Array.isArray(n.mainEntity) ? n.mainEntity : isNode(n.mainEntity) ? [n.mainEntity] : [];
  return entities
    .filter(isNode)
    .map((q) => ({ q: text(q.name), a: text(q.acceptedAnswer) }))
    .filter((f) => f.q && f.a);
}

export interface ParsedJsonLd {
  /** Schema blocks to print as they are (FAQPage removed). */
  blocks: unknown[];
  /** Questions found in any pasted FAQPage. */
  faqs: BlogFaqItem[];
}

export function parseCustomJsonLd(raw: string | undefined | null): ParsedJsonLd {
  const empty: ParsedJsonLd = { blocks: [], faqs: [] };
  if (!raw || !raw.trim()) return empty;

  // People often paste the whole <script> tag, so strip it.
  const cleaned = raw.replace(/<script[^>]*>/gi, "").replace(/<\/script>/gi, "").trim();

  let data: unknown;
  try {
    data = JSON.parse(cleaned);
  } catch {
    return empty;
  }

  const faqs: BlogFaqItem[] = [];
  const blocks: unknown[] = [];

  for (const item of Array.isArray(data) ? data : [data]) {
    if (!isNode(item)) continue;
    if (Array.isArray(item["@graph"])) {
      const rest = item["@graph"].filter((g) => {
        if (isNode(g) && isFaqPage(g)) {
          faqs.push(...faqsFrom(g));
          return false;
        }
        return true;
      });
      if (rest.length) blocks.push({ ...item, "@graph": rest });
    } else if (isFaqPage(item)) {
      faqs.push(...faqsFrom(item));
    } else {
      blocks.push(item);
    }
  }

  return { blocks, faqs };
}

/** JSON for a <script type="application/ld+json">, safe against a stray "</script>". */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
