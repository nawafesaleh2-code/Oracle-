import type { Metadata } from "next";
import Link from "next/link";
import { BarChart3, Eye, FileText, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Admin",
  description: "Oracle admin dashboard.",
};

const numberFormatter = new Intl.NumberFormat("en-US");

export default async function AdminPage(): Promise<React.ReactElement> {
  const [{ data: stats }, { data: articles }] = await Promise.all([
    api.getAdminStats(),
    api.getArticles(),
  ]);

  const cards = [
    {
      label: "Articles",
      value: stats.totalArticles,
      Icon: FileText,
    },
    {
      label: "Subscribers",
      value: stats.totalSubscribers,
      Icon: Users,
    },
    {
      label: "Total views",
      value: stats.totalViews,
      Icon: Eye,
    },
    {
      label: "Published this month",
      value: stats.publishedThisMonth,
      Icon: BarChart3,
    },
  ];

  return (
    <section className="container py-10 md:py-14">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin</h1>
          <p className="mt-1 text-muted-foreground">
            Internal dashboard for content and subscriber management.
          </p>
        </div>
        <Button asChild>
          <Link href="#">New article</Link>
        </Button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ label, value, Icon }) => (
          <Card key={label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {label}
              </CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold">
                {numberFormatter.format(value)}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">Recent articles</h2>
        <div className="mt-4 overflow-hidden rounded-lg border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Author</th>
                <th className="px-4 py-3">Published</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {articles.map((article) => (
                <tr key={article.id} className="hover:bg-muted/30">
                  <td className="px-4 py-3 font-medium">{article.title}</td>
                  <td className="px-4 py-3">
                    <Badge variant="secondary">{article.category}</Badge>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {article.author.name}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {formatDate(article.publishedAt)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Button asChild variant="ghost" size="sm">
                      <Link href={`/articles/${article.slug}`}>View</Link>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
