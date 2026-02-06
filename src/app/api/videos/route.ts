import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const videoQuerySchema = z.object({
  cursor: z.string().optional(),
  limit: z.coerce.number().min(1).max(50).default(20),
  source: z.enum(["YOUTUBE", "BILIBILI", "SELF_HOSTED", "OTHER"]).optional(),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = videoQuerySchema.parse({
      cursor: searchParams.get("cursor") || undefined,
      limit: searchParams.get("limit") || "20",
      source: searchParams.get("source") || undefined,
    });

    const where: Record<string, unknown> = {};
    if (query.source) where.source = query.source;

    const videos = await prisma.video.findMany({
      where,
      orderBy: { publishedAt: "desc" },
      take: query.limit + 1,
      ...(query.cursor ? { cursor: { id: query.cursor }, skip: 1 } : {}),
    });

    const hasMore = videos.length > query.limit;
    const items = hasMore ? videos.slice(0, -1) : videos;
    const nextCursor = hasMore ? items[items.length - 1]?.id : undefined;

    return NextResponse.json({
      success: true,
      data: { items, nextCursor, hasMore },
    });
  } catch (error) {
    console.error("Videos GET error:", error);
    return NextResponse.json(
      { success: false, error: "获取视频列表失败" },
      { status: 500 }
    );
  }
}
