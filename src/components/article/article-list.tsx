"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { ArticleCard } from "./article-card";
import { useInfiniteScroll } from "@/hooks/use-infinite-scroll";
import { Loader2 } from "lucide-react";
import type { ArticleWithAuthor, PaginatedResponse } from "@/types";

interface ArticleListProps {
  categoryId?: string;
  tagId?: string;
  sort?: "latest" | "popular";
  search?: string;
}

async function fetchArticles(params: {
  pageParam?: string;
  categoryId?: string;
  tagId?: string;
  sort?: string;
  search?: string;
}): Promise<PaginatedResponse<ArticleWithAuthor>> {
  const sp = new URLSearchParams();
  if (params.pageParam) sp.set("cursor", params.pageParam);
  if (params.categoryId) sp.set("categoryId", params.categoryId);
  if (params.tagId) sp.set("tagId", params.tagId);
  if (params.sort) sp.set("sort", params.sort);
  if (params.search) sp.set("search", params.search);

  const res = await fetch(`/api/articles?${sp.toString()}`);
  const json = await res.json();
  return json.data ?? { items: [], hasMore: false };
}

export function ArticleList({
  categoryId,
  tagId,
  sort = "latest",
  search,
}: ArticleListProps) {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useInfiniteQuery({
      queryKey: ["articles", categoryId, tagId, sort, search],
      queryFn: ({ pageParam }) =>
        fetchArticles({ pageParam, categoryId, tagId, sort, search }),
      getNextPageParam: (lastPage) =>
        lastPage.hasMore ? lastPage.nextCursor : undefined,
      initialPageParam: undefined as string | undefined,
    });

  const { ref } = useInfiniteScroll(
    () => {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
    { enabled: hasNextPage && !isFetchingNextPage }
  );

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  const articles = data?.pages.flatMap((page) => page.items) ?? [];

  if (articles.length === 0) {
    return (
      <div className="py-12 text-center text-muted-foreground">暂无文章</div>
    );
  }

  return (
    <div className="space-y-4">
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
      <div ref={ref} className="py-4">
        {isFetchingNextPage && (
          <div className="flex justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        )}
      </div>
    </div>
  );
}
