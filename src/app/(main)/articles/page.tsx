"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ArticleList } from "@/components/article/article-list";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

export default function ArticlesPage() {
  return (
    <Suspense fallback={<div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>}>
      <ArticlesContent />
    </Suspense>
  );
}

function ArticlesContent() {
  const searchParams = useSearchParams();
  const categoryId = searchParams.get("categoryId") || undefined;
  const tagId = searchParams.get("tagId") || undefined;
  const searchQuery = searchParams.get("search") || undefined;
  const [sort, setSort] = useState<"latest" | "popular">("latest");

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex gap-8">
        {/* Main content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold">文章</h1>
            <Tabs
              value={sort}
              onValueChange={(v) => setSort(v as "latest" | "popular")}
            >
              <TabsList>
                <TabsTrigger value="latest">最新</TabsTrigger>
                <TabsTrigger value="popular">热门</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          <ArticleList
            sort={sort}
            categoryId={categoryId}
            tagId={tagId}
            search={searchQuery}
          />
        </div>

        {/* Sidebar */}
        <aside className="hidden lg:block w-72 shrink-0 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">热门文章</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">暂无热门文章</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">热门标签</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">暂无标签</p>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
