import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { createArticleSchema, articleQuerySchema } from "@/lib/validations/article";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = articleQuerySchema.parse({
      cursor: searchParams.get("cursor") || undefined,
      limit: searchParams.get("limit") || "20",
      categoryId: searchParams.get("categoryId") || undefined,
      tagId: searchParams.get("tagId") || undefined,
      search: searchParams.get("search") || undefined,
      sort: searchParams.get("sort") || "latest",
      status: searchParams.get("status") || undefined,
    });

    const where: Record<string, unknown> = {
      deletedAt: null,
      status: query.status || "PUBLISHED",
    };

    if (query.categoryId) {
      where.categoryId = query.categoryId;
    }

    if (query.tagId) {
      where.tags = { some: { id: query.tagId } };
    }

    if (query.search) {
      where.OR = [
        { title: { contains: query.search, mode: "insensitive" } },
        { summary: { contains: query.search, mode: "insensitive" } },
      ];
    }

    const orderBy =
      query.sort === "popular"
        ? { viewCount: "desc" as const }
        : { publishedAt: "desc" as const };

    const articles = await prisma.article.findMany({
      where,
      orderBy,
      take: query.limit + 1,
      ...(query.cursor ? { cursor: { id: query.cursor }, skip: 1 } : {}),
      include: {
        author: { select: { id: true, name: true, image: true } },
        category: { select: { id: true, name: true, slug: true } },
        tags: { select: { id: true, name: true, slug: true } },
      },
    });

    const hasMore = articles.length > query.limit;
    const items = hasMore ? articles.slice(0, -1) : articles;
    const nextCursor = hasMore ? items[items.length - 1]?.id : undefined;

    return NextResponse.json({
      success: true,
      data: { items, nextCursor, hasMore },
    });
  } catch (error) {
    console.error("Articles GET error:", error);
    return NextResponse.json(
      { success: false, error: "获取文章列表失败" },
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
    const validated = createArticleSchema.parse(body);

    const article = await prisma.article.create({
      data: {
        title: validated.title,
        slug: validated.slug,
        summary: validated.summary,
        content: validated.content,
        coverImage: validated.coverImage,
        status: validated.status,
        isOriginal: validated.isOriginal,
        sourceUrl: validated.sourceUrl,
        authorId: session.user.id,
        categoryId: validated.categoryId,
        publishedAt: validated.status === "PUBLISHED" ? new Date() : null,
        tags: {
          connect: validated.tagIds.map((id) => ({ id })),
        },
      },
      include: {
        author: { select: { id: true, name: true, image: true } },
        category: { select: { id: true, name: true, slug: true } },
        tags: { select: { id: true, name: true, slug: true } },
      },
    });

    return NextResponse.json({ success: true, data: article }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.name === "ZodError") {
      return NextResponse.json(
        { success: false, error: "输入数据验证失败" },
        { status: 400 }
      );
    }
    console.error("Article POST error:", error);
    return NextResponse.json(
      { success: false, error: "创建文章失败" },
      { status: 500 }
    );
  }
}
