import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    const column = await prisma.column.findUnique({
      where: { slug },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            image: true,
            bio: true,
            _count: {
              select: { articles: true, followers: true, following: true },
            },
          },
        },
      },
    });

    if (!column) {
      return NextResponse.json(
        { success: false, error: "专栏不存在" },
        { status: 404 }
      );
    }

    // Get author's articles
    const articles = await prisma.article.findMany({
      where: {
        authorId: column.authorId,
        status: "PUBLISHED",
        deletedAt: null,
      },
      orderBy: { publishedAt: "desc" },
      take: 20,
      include: {
        author: { select: { id: true, name: true, image: true } },
        category: { select: { id: true, name: true, slug: true } },
        tags: { select: { id: true, name: true, slug: true } },
      },
    });

    return NextResponse.json({
      success: true,
      data: { ...column, articles },
    });
  } catch (error) {
    console.error("Column GET error:", error);
    return NextResponse.json(
      { success: false, error: "获取专栏失败" },
      { status: 500 }
    );
  }
}
