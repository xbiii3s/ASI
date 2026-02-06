import type { Metadata } from "next";
import { NewsTimeline } from "@/components/news/news-timeline";

export const metadata: Metadata = {
  title: "AI 快讯 - AI 无界学院",
  description: "实时追踪 AI 行业最新动态、融资消息和技术突破",
};

export default function NewsPage() {
  return (
    <div className="container max-w-4xl py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">AI 快讯</h1>
        <p className="text-muted-foreground">
          实时追踪 AI 行业最新动态、融资消息和技术突破
        </p>
      </div>
      <NewsTimeline />
    </div>
  );
}
