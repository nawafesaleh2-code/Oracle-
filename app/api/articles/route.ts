import type { NextRequest } from "next/server";
import type { Prisma } from "@prisma/client";

import { jsonError, jsonOk, preflight, withErrorHandling } from "@/lib/api-response";
import { hydrateArticles } from "@/lib/articles";
import { db } from "@/lib/db";
import { articlesQuerySchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 10;

export function OPTIONS(): Response {
  return preflight();
}

export async function GET(request: NextRequest): Promise<Response> {
  return withErrorHandling(async () => {
    const params = Object.fromEntries(request.nextUrl.searchParams.entries());
    const parsed = articlesQuerySchema.safeParse(params);

    if (!parsed.success) {
      return jsonError("Invalid query parameters", 400, parsed.error.flatten());
    }

    const { page, tag, search } = parsed.data;

    const where: Prisma.ArticleWhereInput = { isPublished: true };

    if (tag) {
      // Tags are stored as a JSON-encoded string on SQLite, e.g. ["AI","Markets"].
      // Match the quoted token to avoid spurious substring hits.
      where.tags = { contains: `"${tag.replace(/"/g, "")}"` };
    }

    if (search) {
      where.OR = [
        { title: { contains: search } },
        { subtitle: { contains: search } },
      ];
    }

    const [total, articles] = await Promise.all([
      db.article.count({ where }),
      db.article.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * PAGE_SIZE,
        take: PAGE_SIZE,
      }),
    ]);

    return jsonOk({
      articles: hydrateArticles(articles),
      pagination: {
        page,
        pageSize: PAGE_SIZE,
        total,
        totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
        hasNext: page * PAGE_SIZE < total,
        hasPrev: page > 1,
      },
      filters: { tag: tag ?? null, search: search ?? null },
    });
  });
}
