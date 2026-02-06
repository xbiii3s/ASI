"use client";

import { useQuery } from "@tanstack/react-query";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";
import { format } from "date-fns";
import { NEWS_SENTIMENT_MAP } from "@/lib/constants";
import type { NewsFlashWithAuthor } from "@/types";

export default function AdminNewsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["admin-news"],
    queryFn: async () => {
      const res = await fetch("/api/news?limit=50");
      const json = await res.json();
      return json.data?.items as NewsFlashWithAuthor[];
    },
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">快讯管理</h1>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : !data || data.length === 0 ? (
        <div className="py-12 text-center text-muted-foreground">暂无快讯</div>
      ) : (
        <div className="border rounded-md">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>标题</TableHead>
                <TableHead>作者</TableHead>
                <TableHead>情绪</TableHead>
                <TableHead>发布时间</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((news) => (
                <TableRow key={news.id}>
                  <TableCell className="font-medium max-w-xs truncate">
                    {news.title}
                  </TableCell>
                  <TableCell>{news.author.name}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={NEWS_SENTIMENT_MAP[news.sentiment].color}
                    >
                      {NEWS_SENTIMENT_MAP[news.sentiment].label}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {format(new Date(news.publishedAt), "yyyy-MM-dd HH:mm")}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
