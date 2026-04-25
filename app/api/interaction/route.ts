import type { NextRequest } from "next/server";

import {
  jsonError,
  jsonOk,
  preflight,
  readJson,
  withErrorHandling,
} from "@/lib/api-response";
import { db } from "@/lib/db";
import { interactionSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export function OPTIONS(): Response {
  return preflight();
}

export async function POST(request: NextRequest): Promise<Response> {
  return withErrorHandling(async () => {
    const body = await readJson(request);
    if (body === null) return jsonError("Invalid JSON body", 400);

    const parsed = interactionSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError("Invalid request body", 400, parsed.error.flatten());
    }

    const { subscriberEmail, articleSlug, timeSpent } = parsed.data;

    const article = await db.article.findUnique({
      where: { slug: articleSlug },
      select: { id: true },
    });
    if (!article) return jsonError("Article not found", 404);

    // Anonymous-ish tracking: ensure a subscriber row exists for the email so
    // the FK is satisfied. Existing active subscribers are left untouched.
    const subscriber = await db.subscriber.upsert({
      where: { email: subscriberEmail },
      update: {},
      create: { email: subscriberEmail },
      select: { id: true },
    });

    const interaction = await db.userInteraction.upsert({
      where: {
        subscriberId_articleSlug: {
          subscriberId: subscriber.id,
          articleSlug,
        },
      },
      update: {
        timeSpent: { increment: timeSpent },
        readAt: new Date(),
      },
      create: {
        subscriberId: subscriber.id,
        articleSlug,
        timeSpent,
      },
      select: {
        id: true,
        subscriberId: true,
        articleSlug: true,
        timeSpent: true,
        readAt: true,
      },
    });

    return jsonOk({ interaction }, 200);
  });
}
