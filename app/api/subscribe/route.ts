import type { NextRequest } from "next/server";

import {
  jsonError,
  jsonOk,
  preflight,
  readJson,
  withErrorHandling,
} from "@/lib/api-response";
import { db, stringifyJson } from "@/lib/db";
import { subscribeSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export function OPTIONS(): Response {
  return preflight();
}

export async function POST(request: NextRequest): Promise<Response> {
  return withErrorHandling(async () => {
    const body = await readJson(request);
    if (body === null) return jsonError("Invalid JSON body", 400);

    const parsed = subscribeSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError("Invalid request body", 400, parsed.error.flatten());
    }

    const { email, preferences } = parsed.data;
    const preferencesPayload = stringifyJson({ topics: preferences ?? [] });

    const existing = await db.subscriber.findUnique({ where: { email } });

    if (existing) {
      if (!existing.isActive) {
        const reactivated = await db.subscriber.update({
          where: { email },
          data: { isActive: true, preferences: preferencesPayload },
          select: { id: true, email: true, subscribedAt: true },
        });
        return jsonOk(
          {
            message: "Subscription reactivated",
            subscriber: reactivated,
            reactivated: true,
          },
          200,
        );
      }
      return jsonError("Email is already subscribed", 409);
    }

    const subscriber = await db.subscriber.create({
      data: { email, preferences: preferencesPayload },
      select: { id: true, email: true, subscribedAt: true },
    });

    return jsonOk(
      { message: "Successfully subscribed", subscriber, reactivated: false },
      201,
    );
  });
}
