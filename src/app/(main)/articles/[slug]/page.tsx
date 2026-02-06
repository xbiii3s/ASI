"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MarkdownRenderer } from "@/components/article/markdown-renderer";
import { TableOfContents } from "@/components/article/table-of-contents";
import { LikeButton } from "@/components/shared/like-button";
import { ShareButton } from "@/components/shared/share-button";
import { Eye, Calendar, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { zhCN } from "date-fns/locale";
import type { ArticleDetail } from "@/types";

export default function ArticleDetailPage() {
  const params = useParams();
  const [article, setArticle] = useState<ArticleDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchArticle() {
      try {
        const res = await fetch(`/api/articles/${params.slug}`);
        const data = await res.json();
        if (data.success) {
          setArticle(data.data);
        }
      } catch (error) {
        console.error("Failed to fetch article:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchArticle();
  }, [params.slug]);

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">文章不存在</h1>
        <p className="mt-2 text-muted-foreground">该文章可能已被删除或不存在</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex gap-8">
        {/* Main content */}
        <article className="flex-1 min-w-0 max-w-3xl mx-auto">
          {/* Article header */}
          <header className="space-y-4 mb-8">
            <h1 className="text-3xl font-bold leading-tight md:text-4xl">
              {article.title}
            </h1>

            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={article.author.image || ""} />
                  <AvatarFallback>
                    {article.author.name?.charAt(0) || "U"}
                  </AvatarFallback>
                </Avatar>
                <span className="font-medium text-foreground">
                  {article.author.name}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>
                  {format(
                    new Date(article.publishedAt || article.createdAt),
                    "yyyy年MM月dd日",
                    { locale: zhCN }
                  )}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Eye className="h-4 w-4" />
                <span>{article.viewCount} 阅读</span>
              </div>
            </div>

            {article.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <Badge key={tag.id} variant="secondary">
                    {tag.name}
                  </Badge>
                ))}
              </div>
            )}
          </header>

          <Separator className="mb-8" />

          {/* Article content */}
          <MarkdownRenderer content={article.content} />

          {/* Action buttons */}
          <div className="flex items-center gap-4 mt-8 py-4 border-t">
            <LikeButton
              targetId={article.id}
              targetType="article"
              initialCount={article.likeCount}
            />
            <ShareButton title={article.title} />
          </div>

          {/* Comments section */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4">
              评论 ({article.commentCount})
            </h3>
            {article.comments.length === 0 ? (
              <p className="text-muted-foreground text-sm">暂无评论</p>
            ) : (
              <div className="space-y-4">
                {article.comments.map((comment) => (
                  <div key={comment.id} className="flex gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={comment.author.image || ""} />
                      <AvatarFallback>
                        {comment.author.name?.charAt(0) || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">
                          {comment.author.name}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {format(new Date(comment.createdAt), "MM-dd HH:mm")}
                        </span>
                      </div>
                      <p className="text-sm mt-1">{comment.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </article>

        {/* Table of contents sidebar */}
        <aside className="hidden xl:block w-56 shrink-0">
          <div className="sticky top-20">
            <TableOfContents content={article.content} />
          </div>
        </aside>
      </div>
    </div>
  );
}
