"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useInfiniteQuery } from "@tanstack/react-query";
import { ProjectCard } from "@/components/project/project-card";
import { ProjectFilter } from "@/components/project/project-filter";
import { useInfiniteScroll } from "@/hooks/use-infinite-scroll";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, Search } from "lucide-react";
import { useDebounce } from "@/hooks/use-debounce";
import type { AIProject } from "@prisma/client";
import type { PaginatedResponse } from "@/types";

async function fetchProjects(params: {
  pageParam?: string;
  fundingStage?: string;
  search?: string;
  sort?: string;
}): Promise<PaginatedResponse<AIProject>> {
  const sp = new URLSearchParams();
  if (params.pageParam) sp.set("cursor", params.pageParam);
  if (params.fundingStage) sp.set("fundingStage", params.fundingStage);
  if (params.search) sp.set("search", params.search);
  if (params.sort) sp.set("sort", params.sort);
  const res = await fetch("/api/projects?" + sp.toString());
  const json = await res.json();
  return json.data ?? { items: [], hasMore: false };
}

export default function ProjectsPage() {
  return (
    <Suspense fallback={<div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>}>
      <ProjectsContent />
    </Suspense>
  );
}

function ProjectsContent() {
  const searchParams = useSearchParams();
  const [fundingStage, setFundingStage] = useState<string | undefined>(
    searchParams.get("fundingStage") || undefined
  );
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"latest" | "popular" | "funding">("latest");
  const debouncedSearch = useDebounce(search);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useInfiniteQuery({
      queryKey: ["projects", fundingStage, debouncedSearch, sort],
      queryFn: ({ pageParam }) =>
        fetchProjects({
          pageParam,
          fundingStage,
          search: debouncedSearch,
          sort,
        }),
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

  const projects = data?.pages.flatMap((p) => p.items) ?? [];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">AI 项目库</h1>
        <Tabs
          value={sort}
          onValueChange={(v) =>
            setSort(v as "latest" | "popular" | "funding")
          }
        >
          <TabsList>
            <TabsTrigger value="latest">最新</TabsTrigger>
            <TabsTrigger value="popular">热门</TabsTrigger>
            <TabsTrigger value="funding">融资</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="space-y-4 mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="搜索项目..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <ProjectFilter
          activeStage={fundingStage}
          onStageChange={setFundingStage}
        />
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : projects.length === 0 ? (
        <div className="py-12 text-center text-muted-foreground">
          暂无项目
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <div ref={ref} className="py-4">
            {isFetchingNextPage && (
              <div className="flex justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
