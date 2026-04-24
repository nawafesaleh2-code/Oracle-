import type { Article, Author } from "@/lib/types";

const authors: Record<string, Author> = {
  ada: {
    id: "ada",
    name: "Ada Ember",
    avatarUrl: "https://i.pravatar.cc/150?img=5",
    bio: "Writing about computation, systems, and the edges of ML.",
  },
  leo: {
    id: "leo",
    name: "Leo Park",
    avatarUrl: "https://i.pravatar.cc/150?img=12",
    bio: "Markets reporter. Formerly at Bloomberg.",
  },
  nia: {
    id: "nia",
    name: "Nia Olatunji",
    avatarUrl: "https://i.pravatar.cc/150?img=47",
    bio: "Design systems, product craft, and the occasional long-form essay.",
  },
};

export const articles: Article[] = [
  {
    id: "1",
    slug: "the-new-era-of-foundation-models",
    title: "The New Era of Foundation Models",
    excerpt:
      "Why the next frontier is not bigger models, but better context, memory, and tools.",
    content: `Foundation models have moved past raw scale. The frontier now belongs to systems that reason over long contexts, remember across sessions, and compose tools reliably.

In this piece we unpack what changed in 2025, why retrieval and memory matter more than parameter count, and how product teams can design for agentic workflows without losing determinism.`,
    author: authors.ada,
    category: "AI",
    tags: ["AI", "Foundation Models", "Agents"],
    coverImage: "https://picsum.photos/seed/oracle-1/1200/630",
    publishedAt: "2026-04-02T09:00:00.000Z",
    readingTimeMinutes: 7,
    featured: true,
  },
  {
    id: "2",
    slug: "markets-in-a-high-rate-world",
    title: "Markets in a High-Rate World",
    excerpt:
      "Duration is back. A field guide to allocating capital when risk-free is no longer zero.",
    content: `Rates reset the gravity of every asset class. This essay walks through what a 4% risk-free world means for equities, credit, venture, and real assets — and where the mispricings still live.`,
    author: authors.leo,
    category: "Markets",
    tags: ["Markets", "Macro", "Rates"],
    coverImage: "https://picsum.photos/seed/oracle-2/1200/630",
    publishedAt: "2026-03-20T09:00:00.000Z",
    readingTimeMinutes: 9,
    featured: true,
  },
  {
    id: "3",
    slug: "designing-for-calm",
    title: "Designing for Calm",
    excerpt:
      "How Oracle's editorial interface borrows from ambient computing to reduce cognitive load.",
    content: `Calm design is not minimalism. It is a deliberate hierarchy of signals that lets the reader focus on the work. Here we show the type system, color tokens, and motion rules that power Oracle.`,
    author: authors.nia,
    category: "Design",
    tags: ["Design", "Typography", "Product"],
    coverImage: "https://picsum.photos/seed/oracle-3/1200/630",
    publishedAt: "2026-03-12T09:00:00.000Z",
    readingTimeMinutes: 5,
    featured: true,
  },
  {
    id: "4",
    slug: "the-case-for-small-models",
    title: "The Case for Small Models",
    excerpt:
      "Cheap, fast, and private. Why edge-grade LLMs will own the next wave of consumer apps.",
    content: `Small models beat large ones when latency, cost, and privacy dominate the constraint set. We look at the benchmarks, the hardware, and the product surfaces where small wins.`,
    author: authors.ada,
    category: "AI",
    tags: ["AI", "Edge", "LLMs"],
    coverImage: "https://picsum.photos/seed/oracle-4/1200/630",
    publishedAt: "2026-02-28T09:00:00.000Z",
    readingTimeMinutes: 6,
  },
  {
    id: "5",
    slug: "private-credit-quietly-ate-the-world",
    title: "Private Credit Quietly Ate the World",
    excerpt:
      "A trillion dollars moved off bank balance sheets. What now?",
    content: `Private credit is no longer niche. This piece traces the capital flow since 2015, the structural reasons behind it, and the emerging systemic questions regulators are finally asking.`,
    author: authors.leo,
    category: "Markets",
    tags: ["Markets", "Credit", "Banking"],
    coverImage: "https://picsum.photos/seed/oracle-5/1200/630",
    publishedAt: "2026-02-10T09:00:00.000Z",
    readingTimeMinutes: 8,
  },
  {
    id: "6",
    slug: "the-editor-is-the-product",
    title: "The Editor Is the Product",
    excerpt:
      "Content tools are where brands are won. A tour of Oracle's admin surface.",
    content: `We built Oracle's editor around three principles: fast, forgiving, and legible. In this post we share the opinionated defaults and the small details that compound into a better writing experience.`,
    author: authors.nia,
    category: "Design",
    tags: ["Design", "Editor", "CMS"],
    coverImage: "https://picsum.photos/seed/oracle-6/1200/630",
    publishedAt: "2026-01-22T09:00:00.000Z",
    readingTimeMinutes: 4,
  },
];
