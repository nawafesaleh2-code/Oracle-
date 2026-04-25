import type { NextRequest } from "next/server";

import { jsonError, jsonOk, preflight, withErrorHandling } from "@/lib/api-response";
import { hydrateArticle } from "@/lib/articles";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

interface RouteContext {
  params: { slug: string };
}

export function OPTIONS(): Response {
  return preflight();
}

export async function GET(
  _request: NextRequest,
  { params }: RouteContext,
): Promise<Response> {
  return withErrorHandling(async () => {
    const slug = params.slug?.trim();
    if (!slug) return jsonError("Missing article slug", 400);

    const article = await db.article.findUnique({ where: { slug } });
    if (!article || !article.isPublished) {
      return jsonError("Article not found", 404);
    }

    // Articles are listed createdAt desc, so:
    //   prev = newer article (createdAt > current), nearest above
    //   next = older article (createdAt < current), nearest below
    const [prev, next] = await Promise.all([
      db.article.findFirst({
        where: { isPublished: true, createdAt: { gt: article.createdAt } },
        orderBy: { createdAt: "asc" },
        select: { slug: true, title: true },
      }),
      db.article.findFirst({
        where: { isPublished: true, createdAt: { lt: article.createdAt } },
        orderBy: { createdAt: "desc" },
        select: { slug: true, title: true },
      }),
    ]);

    return jsonOk({
      article: hydrateArticle(article),
      navigation: {
        prev: prev ?? null,
        next: next ?? null,
      },
    });
  });
}
