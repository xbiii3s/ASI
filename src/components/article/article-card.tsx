import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Eye, MessageSquare, ThumbsUp } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { zhCN } from "date-fns/locale";
import type { ArticleWithAuthor } from "@/types";

interface ArticleCardProps {
  article: ArticleWithAuthor;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link href={`/articles/${article.slug}`}>
      <Card className="group overflow-hidden transition-all hover:shadow-md">
        <CardContent className="flex gap-4 p-4">
          <div className="flex-1 space-y-2">
            <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-primary transition-colors">
              {article.title}
            </h3>
            {article.summary && (
              <p className="text-sm text-muted-foreground line-clamp-2">
                {article.summary}
              </p>
            )}
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Avatar className="h-5 w-5">
                  <AvatarImage src={article.author.image || ""} />
                  <AvatarFallback className="text-[10px]">
                    {article.author.name?.charAt(0) || "U"}
                  </AvatarFallback>
                </Avatar>
                <span>{article.author.name}</span>
              </div>
              <span>
                {formatDistanceToNow(new Date(article.publishedAt || article.createdAt), {
                  addSuffix: true,
                  locale: zhCN,
                })}
              </span>
              <div className="flex items-center gap-1">
                <Eye className="h-3 w-3" />
                <span>{article.viewCount}</span>
              </div>
              <div className="flex items-center gap-1">
                <ThumbsUp className="h-3 w-3" />
                <span>{article.likeCount}</span>
              </div>
              <div className="flex items-center gap-1">
                <MessageSquare className="h-3 w-3" />
                <span>{article.commentCount}</span>
              </div>
            </div>
            {article.tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {article.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag.id} variant="secondary" className="text-xs">
                    {tag.name}
                  </Badge>
                ))}
              </div>
            )}
          </div>
          {article.coverImage && (
            <div className="relative hidden sm:block h-28 w-44 shrink-0 overflow-hidden rounded-md">
              <Image
                src={article.coverImage}
                alt={article.title}
                fill
                className="object-cover transition-transform group-hover:scale-105"
              />
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
