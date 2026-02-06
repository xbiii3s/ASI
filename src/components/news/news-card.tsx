"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ExternalLink, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { zhCN } from "date-fns/locale";
import type { NewsFlashWithAuthor } from "@/types";

interface NewsCardProps {
  news: NewsFlashWithAuthor;
}

const sentimentConfig = {
  POSITIVE: {
    label: "利好",
    icon: TrendingUp,
    className: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  },
  NEGATIVE: {
    label: "利空",
    icon: TrendingDown,
    className: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  },
  NEUTRAL: {
    label: "中性",
    icon: Minus,
    className: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
  },
};

export function NewsCard({ news }: NewsCardProps) {
  const config = sentimentConfig[news.sentiment];
  const SentimentIcon = config.icon;

  return (
    <Card className="relative border-l-4 border-l-primary/30 transition-all hover:shadow-md">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2">
              <Badge className={config.className}>
                <SentimentIcon className="mr-1 h-3 w-3" />
                {config.label}
              </Badge>
              {news.isPinned && (
                <Badge variant="outline" className="text-xs">
                  置顶
                </Badge>
              )}
            </div>

            <h3 className="font-semibold text-base leading-snug">
              {news.title}
            </h3>

            <p className="text-sm text-muted-foreground line-clamp-3">
              {news.content}
            </p>

            {news.tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {news.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}

            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Avatar className="h-4 w-4">
                  <AvatarImage src={news.author.image || ""} />
                  <AvatarFallback className="text-[8px]">
                    {news.author.name?.charAt(0) || "U"}
                  </AvatarFallback>
                </Avatar>
                <span>{news.author.name}</span>
              </div>
              <span>
                {formatDistanceToNow(new Date(news.publishedAt), {
                  addSuffix: true,
                  locale: zhCN,
                })}
              </span>
              {news.sourceName && (
                <a
                  href={news.sourceUrl || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-primary hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink className="h-3 w-3" />
                  {news.sourceName}
                </a>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
