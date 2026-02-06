"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { useInfiniteScroll } from "@/hooks/use-infinite-scroll";
import { NewsCard } from "./news-card";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";
import type { NewsFlashWithAuthor, PaginatedResponse } from "@/types";
import { useState, useMemo, useCallback } from "react";
import { format } from "date-fns";
import { zhCN } from "date-fns/locale";

const sentimentFilters = [
  { label: "全部", value: "" },
  { label: "利好", value: "POSITIVE" },
  { label: "利空", value: "NEGATIVE" },
  { label: "中性", value: "NEUTRAL" },
];

async function fetchNews({
  pageParam,
  sentiment,
}: {
  pageParam?: string;
  sentiment?: string;
}): Promise<{ data: PaginatedResponse<NewsFlashWithAuthor> }> {
  const params = new URLSearchParams();
  if (pageParam) params.set("cursor", pageParam);
  if (sentiment) params.set("sentiment", sentiment);
  params.set("limit", "30");

  const res = await fetch(`/api/news?${params.toString()}`);
  if (!res.ok) throw new Error("获取快讯失败");
  const json = await res.json();
  return { data: json.data ?? { items: [], hasMore: false } };
}

export function NewsTimeline() {
  const [sentiment, setSentiment] = useState("");

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useInfiniteQuery({
    queryKey: ["news", sentiment],
    queryFn: ({ pageParam }) => fetchNews({ pageParam, sentiment }),
    getNextPageParam: (lastPage) =>
      lastPage.data.hasMore ? lastPage.data.nextCursor : undefined,
    initialPageParam: undefined as string | undefined,
  });

  const loadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const { ref } = useInfiniteScroll(loadMore, {
    enabled: hasNextPage && !isFetchingNextPage,
  });

  const allItems = useMemo(
    () => data?.pages.flatMap((page) => page.data.items) ?? [],
    [data]
  );

  const groupedByDate = useMemo(() => {
    const groups: Record<string, NewsFlashWithAuthor[]> = {};
    for (const item of allItems) {
      const dateKey = format(new Date(item.publishedAt), "yyyy-MM-dd");
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(item);
    }
    return Object.entries(groups).sort(([a], [b]) => b.localeCompare(a));
  }, [allItems]);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 flex-wrap">
        {sentimentFilters.map((filter) => (
          <Badge
            key={filter.value}
            variant={sentiment === filter.value ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => setSentiment(filter.value)}
          >
            {filter.label}
          </Badge>
        ))}
      </div>

      {isLoading && (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          <span className="ml-2 text-muted-foreground">加载中...</span>
        </div>
      )}

      {isError && (
        <div className="text-center py-12 text-muted-foreground">
          加载失败，请刷新重试
        </div>
      )}

      {!isLoading && allItems.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          暂无快讯
        </div>
      )}

      <div className="space-y-8">
        {groupedByDate.map(([dateKey, items]) => (
          <div key={dateKey}>
            <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm py-2 mb-3">
              <h2 className="text-sm font-semibold text-muted-foreground">
                {format(new Date(dateKey), "M月d日 EEEE", { locale: zhCN })}
              </h2>
            </div>
            <div className="relative space-y-3 pl-4 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-px before:bg-border">
              {items.map((news) => (
                <div key={news.id} className="relative">
                  <div className="absolute -left-4 top-4 w-2 h-2 rounded-full bg-primary" />
                  <NewsCard news={news} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div ref={ref} className="py-4">
        {isFetchingNextPage && (
          <div className="flex items-center justify-center">
            <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
            <span className="ml-2 text-sm text-muted-foreground">
              加载更多...
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
