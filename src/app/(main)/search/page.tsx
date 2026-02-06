"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArticleCard } from "@/components/article/article-card";
import { ProjectCard } from "@/components/project/project-card";
import { Loader2 } from "lucide-react";
import type { ArticleWithAuthor } from "@/types";
import type { AIProject } from "@prisma/client";

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>}>
      <SearchContent />
    </Suspense>
  );
}

function SearchContent() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") || "";

  const { data, isLoading } = useQuery({
    queryKey: ["search", q],
    queryFn: async () => {
      if (!q) return null;
      const res = await fetch("/api/search?q=" + encodeURIComponent(q));
      const json = await res.json();
      return json.data as {
        articles?: ArticleWithAuthor[];
        news?: unknown[];
        projects?: AIProject[];
        videos?: unknown[];
      };
    },
    enabled: !!q,
  });

  if (!q) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">搜索</h1>
        <p className="mt-2 text-muted-foreground">请输入关键词进行搜索</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-2">
        搜索: &ldquo;{q}&rdquo;
      </h1>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : !data ? (
        <div className="py-12 text-center text-muted-foreground">
          未找到相关结果
        </div>
      ) : (
        <Tabs defaultValue="articles" className="mt-6">
          <TabsList>
            <TabsTrigger value="articles">
              文章 ({data.articles?.length || 0})
            </TabsTrigger>
            <TabsTrigger value="projects">
              项目 ({data.projects?.length || 0})
            </TabsTrigger>
          </TabsList>
          <TabsContent value="articles" className="mt-4">
            {data.articles && data.articles.length > 0 ? (
              <div className="space-y-4">
                {data.articles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            ) : (
              <p className="py-8 text-center text-muted-foreground">
                未找到相关文章
              </p>
            )}
          </TabsContent>
          <TabsContent value="projects" className="mt-4">
            {data.projects && data.projects.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.projects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            ) : (
              <p className="py-8 text-center text-muted-foreground">
                未找到相关项目
              </p>
            )}
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
