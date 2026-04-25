import * as React from "react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Article } from "@/lib/types";
import { cn, formatDate } from "@/lib/utils";

interface ArticleCardProps {
  article: Article;
  className?: string;
  priority?: boolean;
}

export function ArticleCard({
  article,
  className,
  priority = false,
}: ArticleCardProps): React.ReactElement {
  return (
    <Card
      className={cn(
        "group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-md",
        className,
      )}
    >
      <Link
        href={`/articles/${article.slug}`}
        className="relative block aspect-[16/9] w-full overflow-hidden"
      >
        <Image
          src={article.coverImage}
          alt={article.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={priority}
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </Link>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Badge variant="secondary">{article.category}</Badge>
          <span className="text-xs text-muted-foreground">
            {article.readingTimeMinutes} min read
          </span>
        </div>
        <CardTitle className="mt-2 text-xl leading-snug">
          <Link
            href={`/articles/${article.slug}`}
            className="transition-colors hover:text-primary"
          >
            {article.title}
          </Link>
        </CardTitle>
        <CardDescription className="line-clamp-2">
          {article.excerpt}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1" />
      <CardFooter className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{article.author.name}</span>
        <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
      </CardFooter>
    </Card>
  );
}
