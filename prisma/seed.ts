import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

interface ArticleSeed {
  slug: string;
  title: string;
  subtitle: string;
  content: string;
  author: string;
  coverImage: string;
  tags: string[];
  isPublished: boolean;
}

const articles: ArticleSeed[] = [
  {
    slug: "the-new-era-of-foundation-models",
    title: "The New Era of Foundation Models",
    subtitle:
      "Why the next frontier is not bigger models, but better context, memory, and tools.",
    content:
      "Foundation models have moved past raw scale. The frontier now belongs to systems that reason over long contexts, remember across sessions, and compose tools reliably.\n\nIn this piece we unpack what changed in 2025, why retrieval and memory matter more than parameter count, and how product teams can design for agentic workflows without losing determinism.",
    author: "Ada Ember",
    coverImage: "https://picsum.photos/seed/oracle-1/1200/630",
    tags: ["AI", "Foundation Models", "Agents"],
    isPublished: true,
  },
  {
    slug: "markets-in-a-high-rate-world",
    title: "Markets in a High-Rate World",
    subtitle:
      "Duration is back. A field guide to allocating capital when risk-free is no longer zero.",
    content:
      "Rates reset the gravity of every asset class. This essay walks through what a 4% risk-free world means for equities, credit, venture, and real assets — and where the mispricings still live.",
    author: "Leo Park",
    coverImage: "https://picsum.photos/seed/oracle-2/1200/630",
    tags: ["Markets", "Macro", "Rates"],
    isPublished: true,
  },
  {
    slug: "designing-for-calm",
    title: "Designing for Calm",
    subtitle:
      "How Oracle's editorial interface borrows from ambient computing to reduce cognitive load.",
    content:
      "Calm design is not minimalism. It is a deliberate hierarchy of signals that lets the reader focus on the work. Here we show the type system, color tokens, and motion rules that power Oracle.",
    author: "Nia Olatunji",
    coverImage: "https://picsum.photos/seed/oracle-3/1200/630",
    tags: ["Design", "Typography", "Product"],
    isPublished: true,
  },
  {
    slug: "the-case-for-small-models",
    title: "The Case for Small Models",
    subtitle:
      "Cheap, fast, and private. Why edge-grade LLMs will own the next wave of consumer apps.",
    content:
      "Small models beat large ones when latency, cost, and privacy dominate the constraint set. We look at the benchmarks, the hardware, and the product surfaces where small wins.",
    author: "Ada Ember",
    coverImage: "https://picsum.photos/seed/oracle-4/1200/630",
    tags: ["AI", "Edge", "LLMs"],
    isPublished: true,
  },
  {
    slug: "private-credit-quietly-ate-the-world",
    title: "Private Credit Quietly Ate the World",
    subtitle: "A trillion dollars moved off bank balance sheets. What now?",
    content:
      "Private credit is no longer niche. This piece traces the capital flow since 2015, the structural reasons behind it, and the emerging systemic questions regulators are finally asking.",
    author: "Leo Park",
    coverImage: "https://picsum.photos/seed/oracle-5/1200/630",
    tags: ["Markets", "Credit", "Banking"],
    isPublished: false,
  },
];

const subscribers = [
  {
    email: "reader+one@example.com",
    preferences: { topics: ["AI", "Design"], frequency: "weekly" },
  },
  {
    email: "reader+two@example.com",
    preferences: { topics: ["Markets"], frequency: "weekly" },
  },
];

async function main(): Promise<void> {
  console.log("Seeding database...");

  await prisma.userInteraction.deleteMany();
  await prisma.newsletterDraft.deleteMany();
  await prisma.subscriber.deleteMany();
  await prisma.article.deleteMany();

  const createdArticles = await Promise.all(
    articles.map((article) =>
      prisma.article.create({
        data: {
          slug: article.slug,
          title: article.title,
          subtitle: article.subtitle,
          content: article.content,
          author: article.author,
          coverImage: article.coverImage,
          tags: JSON.stringify(article.tags),
          isPublished: article.isPublished,
        },
      }),
    ),
  );
  console.log(`  • created ${createdArticles.length} articles`);

  const createdSubscribers = await Promise.all(
    subscribers.map((sub) =>
      prisma.subscriber.create({
        data: {
          email: sub.email,
          preferences: JSON.stringify(sub.preferences),
        },
      }),
    ),
  );
  console.log(`  • created ${createdSubscribers.length} subscribers`);

  const publishedIds = createdArticles
    .filter((a) => a.isPublished)
    .slice(0, 3)
    .map((a) => a.id);

  await prisma.newsletterDraft.create({
    data: {
      subject: "Oracle Weekly — This week in AI & Markets",
      content:
        "<h1>Oracle Weekly</h1><p>Our curated picks for the week.</p>",
      createdByAI: true,
      articlesIds: JSON.stringify(publishedIds),
    },
  });
  console.log("  • created 1 newsletter draft");

  if (createdSubscribers[0]) {
    await prisma.userInteraction.createMany({
      data: [
        {
          subscriberId: createdSubscribers[0].id,
          articleSlug: articles[0].slug,
          timeSpent: 240,
        },
        {
          subscriberId: createdSubscribers[0].id,
          articleSlug: articles[2].slug,
          timeSpent: 95,
        },
      ],
    });
    console.log("  • created 2 user interactions");
  }

  console.log("Seed complete.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
