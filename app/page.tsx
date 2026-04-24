import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ArticleCard } from "@/components/article-card";
import { NewsletterForm } from "@/components/newsletter-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/utils";

export default async function HomePage(): Promise<React.ReactElement> {
  const [{ data: featured }, { data: articles }] = await Promise.all([
    api.getFeaturedArticles(),
    api.getArticles(),
  ]);

  const hero = featured[0];
  const rest = articles.filter((a) => a.id !== hero?.id);

  return (
    <>
      <section className="border-b">
        <div className="container grid gap-10 py-14 md:grid-cols-2 md:py-20">
          <div className="flex flex-col justify-center">
            <Badge variant="secondary" className="w-fit">
              New this week
            </Badge>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              Sharp writing on AI, markets, and the future.
            </h1>
            <p className="mt-4 max-w-prose text-muted-foreground">
              Oracle publishes a small number of carefully edited pieces each week.
              No noise. Just the ideas worth your time.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/subscribe">
                  Subscribe
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#articles">Read latest</Link>
              </Button>
            </div>
          </div>

          {hero ? (
            <Link
              href={`/articles/${hero.slug}`}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl border"
            >
              <Image
                src={hero.coverImage}
                alt={hero.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <Badge className="bg-white/20 text-white hover:bg-white/30">
                  {hero.category}
                </Badge>
                <h2 className="mt-2 text-2xl font-semibold leading-tight">
                  {hero.title}
                </h2>
                <p className="mt-1 text-sm text-white/80">
                  {formatDate(hero.publishedAt)} • {hero.readingTimeMinutes} min read
                </p>
              </div>
            </Link>
          ) : null}
        </div>
      </section>

      <section id="articles" className="container py-14 md:py-20">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Latest articles
            </h2>
            <p className="mt-1 text-muted-foreground">
              A curated feed across AI, markets, and design.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((article, index) => (
            <ArticleCard
              key={article.id}
              article={article}
              priority={index < 3}
            />
          ))}
        </div>
      </section>

      <section className="border-t bg-muted/40">
        <div className="container grid gap-10 py-14 md:grid-cols-2 md:py-20">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Get Oracle in your inbox
            </h2>
            <p className="mt-2 max-w-prose text-muted-foreground">
              One short dispatch each week. No ads, no filler. Unsubscribe anytime.
            </p>
          </div>
          <div className="flex items-center">
            <NewsletterForm variant="inline" className="w-full max-w-lg" />
          </div>
        </div>
      </section>
    </>
  );
}
