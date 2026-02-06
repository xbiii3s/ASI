import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const searchSchema = z.object({
  q: z.string().min(1).max(100),
  type: z
    .enum(["article", "news", "project", "video", "resource"])
    .optional(),
  limit: z.coerce.number().min(1).max(50).default(20),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchSchema.parse({
      q: searchParams.get("q") || "",
      type: searchParams.get("type") || undefined,
      limit: searchParams.get("limit") || "20",
    });

    const results: Record<string, unknown[]> = {};

    if (!query.type || query.type === "article") {
      results.articles = await prisma.article.findMany({
        where: {
          status: "PUBLISHED",
          deletedAt: null,
          OR: [
            { title: { contains: query.q, mode: "insensitive" } },
            { summary: { contains: query.q, mode: "insensitive" } },
          ],
        },
        take: query.limit,
        orderBy: { publishedAt: "desc" },
        include: {
          author: { select: { id: true, name: true, image: true } },
          tags: { select: { id: true, name: true, slug: true } },
        },
      });
    }

    if (!query.type || query.type === "news") {
      results.news = await prisma.newsFlash.findMany({
        where: {
          OR: [
            { title: { contains: query.q, mode: "insensitive" } },
            { content: { contains: query.q, mode: "insensitive" } },
          ],
        },
        take: query.limit,
        orderBy: { publishedAt: "desc" },
        include: {
          author: { select: { id: true, name: true, image: true } },
        },
      });
    }

    if (!query.type || query.type === "project") {
      results.projects = await prisma.aIProject.findMany({
        where: {
          OR: [
            { name: { contains: query.q, mode: "insensitive" } },
            { description: { contains: query.q, mode: "insensitive" } },
          ],
        },
        take: query.limit,
        orderBy: { createdAt: "desc" },
      });
    }

    if (!query.type || query.type === "video") {
      results.videos = await prisma.video.findMany({
        where: {
          OR: [
            { title: { contains: query.q, mode: "insensitive" } },
            { description: { contains: query.q, mode: "insensitive" } },
          ],
        },
        take: query.limit,
        orderBy: { publishedAt: "desc" },
      });
    }

    return NextResponse.json({ success: true, data: results });
  } catch (error) {
    console.error("Search error:", error);
    return NextResponse.json(
      { success: false, error: "搜索失败" },
      { status: 500 }
    );
  }
}
