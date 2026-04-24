import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { NewsletterForm } from "@/components/newsletter-form";
import { Badge } from "@/components/ui/badge";
import { articles } from "@/data/articles";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/utils";

interface ArticlePageProps {
  params: { slug: string };
}

export function generateStaticParams(): Array<{ slug: string }> {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { data: article } = await api.getArticleBySlug(params.slug);
  if (!article) return { title: "Article not found" };

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [{ url: article.coverImage }],
      type: "article",
      publishedTime: article.publishedAt,
      authors: [article.author.name],
    },
  };
}

export default async function ArticlePage({
  params,
}: ArticlePageProps): Promise<React.ReactElement> {
  const { data: article } = await api.getArticleBySlug(params.slug);
  if (!article) notFound();

  return (
    <article className="container max-w-3xl py-10 md:py-16">
      <Link
        href="/#articles"
        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        ← Back to articles
      </Link>

      <header className="mt-6">
        <Badge variant="secondary">{article.category}</Badge>
        <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
          {article.title}
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">{article.excerpt}</p>

        <div className="mt-6 flex items-center gap-3">
          <Image
            src={article.author.avatarUrl}
            alt={article.author.name}
            width={40}
            height={40}
            className="h-10 w-10 rounded-full"
          />
          <div className="text-sm">
            <p className="font-medium">{article.author.name}</p>
            <p className="text-muted-foreground">
              {formatDate(article.publishedAt)} • {article.readingTimeMinutes} min read
            </p>
          </div>
        </div>
      </header>

      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-xl border">
        <Image
          src={article.coverImage}
          alt={article.title}
          fill
          sizes="(max-width: 768px) 100vw, 768px"
          priority
          className="object-cover"
        />
      </div>

      <div className="prose prose-neutral dark:prose-invert mt-10 max-w-none">
        {article.content.split("\n\n").map((paragraph, index) => (
          <p key={index} className="mb-6 leading-relaxed text-foreground/90">
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-2 border-t pt-6">
        {article.tags.map((tag) => (
          <Badge key={tag} variant="outline">
            #{tag}
          </Badge>
        ))}
      </div>

      <section className="mt-14 rounded-xl border bg-muted/40 p-6">
        <h2 className="text-xl font-semibold tracking-tight">Enjoyed this?</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Get the next Oracle essay in your inbox.
        </p>
        <NewsletterForm variant="inline" className="mt-4" />
      </section>
    </article>
  );
}
