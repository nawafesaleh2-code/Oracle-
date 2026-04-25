export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: Author;
  category: string;
  tags: string[];
  coverImage: string;
  publishedAt: string;
  readingTimeMinutes: number;
  featured?: boolean;
}

export interface Author {
  id: string;
  name: string;
  avatarUrl: string;
  bio?: string;
}

export interface Subscriber {
  id: string;
  email: string;
  name?: string;
  createdAt: string;
}

export interface NewsletterFormData {
  email: string;
  name?: string;
}

export interface AdminStats {
  totalArticles: number;
  totalSubscribers: number;
  totalViews: number;
  publishedThisMonth: number;
}

export type ThemeMode = "light" | "dark" | "system";

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface ApiResponse<T> {
  data: T;
  error: string | null;
}
