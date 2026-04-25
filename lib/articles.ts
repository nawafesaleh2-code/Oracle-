import type { Article as DbArticle } from "@prisma/client";

import { parseJson } from "@/lib/db";

export interface HydratedArticle extends Omit<DbArticle, "tags"> {
  tags: string[];
}

export function hydrateArticle(article: DbArticle): HydratedArticle {
  return { ...article, tags: parseJson<string[]>(article.tags, []) };
}

export function hydrateArticles(articles: DbArticle[]): HydratedArticle[] {
  return articles.map(hydrateArticle);
}
