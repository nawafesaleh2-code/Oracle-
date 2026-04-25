import { z } from "zod";

export const articlesQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  tag: z.string().trim().min(1).max(64).optional(),
  search: z.string().trim().min(1).max(200).optional(),
});
export type ArticlesQuery = z.infer<typeof articlesQuerySchema>;

export const subscribeSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  preferences: z
    .array(z.string().trim().min(1).max(64))
    .max(20)
    .optional(),
});
export type SubscribeBody = z.infer<typeof subscribeSchema>;

export const interactionSchema = z.object({
  subscriberEmail: z.string().trim().toLowerCase().email(),
  articleSlug: z.string().trim().min(1).max(200),
  // Bound timeSpent to [0, 24h] so a malformed client can't poison stats.
  timeSpent: z.number().int().nonnegative().max(86_400),
});
export type InteractionBody = z.infer<typeof interactionSchema>;
