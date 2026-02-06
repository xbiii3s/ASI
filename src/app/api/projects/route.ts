import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const projectQuerySchema = z.object({
  cursor: z.string().optional(),
  limit: z.coerce.number().min(1).max(50).default(20),
  fundingStage: z.string().optional(),
  tag: z.string().optional(),
  search: z.string().optional(),
  sort: z.enum(["latest", "funding", "popular"]).default("latest"),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = projectQuerySchema.parse({
      cursor: searchParams.get("cursor") || undefined,
      limit: searchParams.get("limit") || "20",
      fundingStage: searchParams.get("fundingStage") || undefined,
      tag: searchParams.get("tag") || undefined,
      search: searchParams.get("search") || undefined,
      sort: searchParams.get("sort") || "latest",
    });

    const where: Record<string, unknown> = {};

    if (query.fundingStage) {
      where.fundingStage = query.fundingStage;
    }

    if (query.tag) {
      where.tags = { has: query.tag };
    }

    if (query.search) {
      where.OR = [
        { name: { contains: query.search, mode: "insensitive" } },
        { description: { contains: query.search, mode: "insensitive" } },
      ];
    }

    const orderByMap = {
      latest: { createdAt: "desc" as const },
      popular: { viewCount: "desc" as const },
      funding: { lastFundingDate: "desc" as const },
    };

    const projects = await prisma.aIProject.findMany({
      where,
      orderBy: orderByMap[query.sort],
      take: query.limit + 1,
      ...(query.cursor ? { cursor: { id: query.cursor }, skip: 1 } : {}),
    });

    const hasMore = projects.length > query.limit;
    const items = hasMore ? projects.slice(0, -1) : projects;
    const nextCursor = hasMore ? items[items.length - 1]?.id : undefined;

    return NextResponse.json({
      success: true,
      data: { items, nextCursor, hasMore },
    });
  } catch (error) {
    console.error("Projects GET error:", error);
    return NextResponse.json(
      { success: false, error: "获取项目列表失败" },
      { status: 500 }
    );
  }
}
