import { articles } from "@/data/articles";
import type { AdminStats, ApiResponse, Article, NewsletterFormData } from "@/lib/types";

const simulateLatency = <T,>(payload: T, ms = 120): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(payload), ms));

export const api = {
  async getArticles(): Promise<ApiResponse<Article[]>> {
    const data = await simulateLatency([...articles]);
    return { data, error: null };
  },

  async getFeaturedArticles(): Promise<ApiResponse<Article[]>> {
    const data = await simulateLatency(articles.filter((a) => a.featured));
    return { data, error: null };
  },

  async getArticleBySlug(slug: string): Promise<ApiResponse<Article | null>> {
    const found = articles.find((a) => a.slug === slug) ?? null;
    const data = await simulateLatency(found);
    return { data, error: data ? null : "Article not found" };
  },

  async subscribe(form: NewsletterFormData): Promise<ApiResponse<{ subscribed: true }>> {
    if (!form.email || !form.email.includes("@")) {
      return { data: { subscribed: true }, error: "Invalid email address" };
    }
    await simulateLatency(null, 200);
    return { data: { subscribed: true }, error: null };
  },

  async getAdminStats(): Promise<ApiResponse<AdminStats>> {
    const now = new Date();
    const published = articles.filter((a) => {
      const d = new Date(a.publishedAt);
      return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
    }).length;

    const stats: AdminStats = {
      totalArticles: articles.length,
      totalSubscribers: 1_284,
      totalViews: 42_137,
      publishedThisMonth: published,
    };
    const data = await simulateLatency(stats);
    return { data, error: null };
  },
};

export type Api = typeof api;
