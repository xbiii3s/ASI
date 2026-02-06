"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useInfiniteQuery } from "@tanstack/react-query";
import { PostCard } from "@/components/community/post-card";
import { TopicSidebar } from "@/components/community/topic-sidebar";
import { useInfiniteScroll } from "@/hooks/use-infinite-scroll";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import type { PostWithAuthor, PaginatedResponse } from "@/types";

async function fetchPosts(params: {
  pageParam?: string;
  topicId?: string;
  sort?: string;
}): Promise<PaginatedResponse<PostWithAuthor>> {
  const sp = new URLSearchParams();
  if (params.pageParam) sp.set("cursor", params.pageParam);
  if (params.topicId) sp.set("topicId", params.topicId);
  if (params.sort) sp.set("sort", params.sort);
  const res = await fetch("/api/posts?" + sp.toString());
  const json = await res.json();
  return json.data ?? { items: [], hasMore: false };
}

export default function CommunityPage() {
  return (
    <Suspense fallback={<div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>}>
      <CommunityContent />
    </Suspense>
  );
}

function CommunityContent() {
  const searchParams = useSearchParams();
  const topicId = searchParams.get("topicId") || undefined;
  const [sort, setSort] = useState<"latest" | "popular">("latest");

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useInfiniteQuery({
      queryKey: ["posts", topicId, sort],
      queryFn: ({ pageParam }) => fetchPosts({ pageParam, topicId, sort }),
      getNextPageParam: (lastPage) =>
        lastPage.hasMore ? lastPage.nextCursor : undefined,
      initialPageParam: undefined as string | undefined,
    });

  const { ref } = useInfiniteScroll(
    () => {
      if (hasNextPage && !isFetchingNextPage) fetchNextPage();
    },
    { enabled: hasNextPage && !isFetchingNextPage }
  );

  const posts = data?.pages.flatMap((p) => p.items) ?? [];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex gap-8">
        <aside className="hidden lg:block w-56 shrink-0">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">话题</CardTitle>
            </CardHeader>
            <CardContent>
              <TopicSidebar activeTopicId={topicId} />
            </CardContent>
          </Card>
        </aside>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold">社区</h1>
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

          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : posts.length === 0 ? (
            <div className="py-12 text-center text-muted-foreground">
              暂无帖子
            </div>
          ) : (
            <div className="space-y-4">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
              <div ref={ref} className="py-4">
                {isFetchingNextPage && (
                  <div className="flex justify-center">
                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
