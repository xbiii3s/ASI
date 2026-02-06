"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArticleCard } from "@/components/article/article-card";
import { Loader2, Users } from "lucide-react";
import { toast } from "sonner";
import { useCurrentUser } from "@/hooks/use-current-user";
import type { ArticleWithAuthor } from "@/types";

interface ColumnDetail {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  isVerified: boolean;
  followerCount: number;
  authorId: string;
  author: {
    id: string;
    name: string;
    image: string;
    bio: string | null;
    _count: { articles: number; followers: number; following: number };
  };
  articles: ArticleWithAuthor[];
}

export default function ColumnDetailPage() {
  const params = useParams();
  const { isAuthenticated } = useCurrentUser();
  const [column, setColumn] = useState<ColumnDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    async function fetchColumn() {
      try {
        const res = await fetch(`/api/columns/${params.authorId}`);
        const data = await res.json();
        if (data.success) setColumn(data.data);
      } catch (error) {
        console.error("Failed to fetch column:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchColumn();
  }, [params.authorId]);

  const handleFollow = async () => {
    if (!isAuthenticated) {
      toast.error("请先登录");
      return;
    }
    if (!column) return;

    try {
      const res = await fetch("/api/follow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ followingId: column.authorId }),
      });

      if (res.ok) {
        const data = await res.json();
        setIsFollowing(data.data.following);
        setColumn((prev) =>
          prev
            ? {
                ...prev,
                followerCount:
                  prev.followerCount + (data.data.following ? 1 : -1),
              }
            : null
        );
      }
    } catch {
      toast.error("操作失败");
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!column) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">专栏不存在</h1>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      {/* Column header */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8">
        <Avatar className="h-20 w-20">
          <AvatarImage src={column.author.image || ""} />
          <AvatarFallback className="text-2xl">
            {column.author.name?.charAt(0) || "U"}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 text-center sm:text-left">
          <div className="flex items-center gap-2 justify-center sm:justify-start">
            <h1 className="text-2xl font-bold">{column.name}</h1>
            {column.isVerified && <Badge>认证</Badge>}
          </div>
          <p className="text-muted-foreground mt-1">{column.author.name}</p>
          {column.description && (
            <p className="text-sm text-muted-foreground mt-2">
              {column.description}
            </p>
          )}
          <div className="flex items-center gap-4 mt-3 justify-center sm:justify-start text-sm text-muted-foreground">
            <span>{column.author._count.articles} 篇文章</span>
            <span className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              {column.followerCount} 关注者
            </span>
          </div>
        </div>
        <Button
          variant={isFollowing ? "outline" : "default"}
          onClick={handleFollow}
        >
          {isFollowing ? "已关注" : "关注"}
        </Button>
      </div>

      <Separator className="mb-6" />

      <Tabs defaultValue="articles">
        <TabsList>
          <TabsTrigger value="articles">文章</TabsTrigger>
          <TabsTrigger value="about">关于</TabsTrigger>
        </TabsList>
        <TabsContent value="articles" className="mt-6">
          {column.articles.length === 0 ? (
            <div className="py-8 text-center text-muted-foreground">
              暂无文章
            </div>
          ) : (
            <div className="space-y-4">
              {column.articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          )}
        </TabsContent>
        <TabsContent value="about" className="mt-6">
          <div className="prose prose-neutral dark:prose-invert">
            <p>{column.author.bio || column.description || "暂无简介"}</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
