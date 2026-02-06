"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import type { Topic } from "@prisma/client";

interface TopicSidebarProps {
  activeTopicId?: string;
}

export function TopicSidebar({ activeTopicId }: TopicSidebarProps) {
  const { data, isLoading } = useQuery({
    queryKey: ["topics"],
    queryFn: async () => {
      const res = await fetch("/api/topics");
      const json = await res.json();
      return json.data as Topic[];
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-4">
        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <nav className="space-y-1">
      <Link
        href="/community"
        className={cn(
          "block px-3 py-2 text-sm rounded-md transition-colors",
          !activeTopicId
            ? "bg-accent text-accent-foreground font-medium"
            : "text-muted-foreground hover:bg-accent"
        )}
      >
        全部话题
      </Link>
      {data?.map((topic) => (
        <Link
          key={topic.id}
          href={`/community?topicId=${topic.id}`}
          className={cn(
            "block px-3 py-2 text-sm rounded-md transition-colors",
            activeTopicId === topic.id
              ? "bg-accent text-accent-foreground font-medium"
              : "text-muted-foreground hover:bg-accent"
          )}
        >
          <div className="flex items-center justify-between">
            <span>{topic.icon ? `${topic.icon} ` : ""}{topic.name}</span>
            <span className="text-xs">{topic.postCount}</span>
          </div>
        </Link>
      ))}
    </nav>
  );
}
