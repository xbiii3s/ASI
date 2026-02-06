import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const cursor = searchParams.get("cursor") || undefined;
    const limit = parseInt(searchParams.get("limit") || "30", 10);
    const sentiment = searchParams.get("sentiment") || undefined;

    const where: Record<string, unknown> = {};

    if (sentiment && ["POSITIVE", "NEGATIVE", "NEUTRAL"].includes(sentiment)) {
      where.sentiment = sentiment;
    }

    const newsFlashes = await prisma.newsFlash.findMany({
      where,
      orderBy: { publishedAt: "desc" },
      take: limit + 1,
      ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
      include: {
        author: { select: { id: true, name: true, image: true } },
      },
    });

    const hasMore = newsFlashes.length > limit;
    const items = hasMore ? newsFlashes.slice(0, -1) : newsFlashes;
    const nextCursor = hasMore ? items[items.length - 1]?.id : undefined;

    return NextResponse.json({
      success: true,
      data: { items, nextCursor, hasMore },
    });
  } catch (error) {
    console.error("News GET error:", error);
    return NextResponse.json(
      { success: false, error: "获取快讯列表失败" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "请先登录" },
        { status: 401 }
      );
    }

    if (session.user.role !== "AUTHOR" && session.user.role !== "ADMIN") {
      return NextResponse.json(
        { success: false, error: "没有发布权限" },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { title, content, sourceUrl, sourceName, sentiment, tags, isPinned } = body;

    if (!title || !content) {
      return NextResponse.json(
        { success: false, error: "标题和内容不能为空" },
        { status: 400 }
      );
    }

    const newsFlash = await prisma.newsFlash.create({
      data: {
        title,
        content,
        sourceUrl: sourceUrl || null,
        sourceName: sourceName || null,
        sentiment: sentiment || "NEUTRAL",
        tags: tags || [],
        isPinned: isPinned || false,
        authorId: session.user.id,
      },
      include: {
        author: { select: { id: true, name: true, image: true } },
      },
    });

    return NextResponse.json(
      { success: true, data: newsFlash },
      { status: 201 }
    );
  } catch (error) {
    console.error("News POST error:", error);
    return NextResponse.json(
      { success: false, error: "创建快讯失败" },
      { status: 500 }
    );
  }
}
