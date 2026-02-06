import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { updateArticleSchema } from "@/lib/validations/article";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Try to find by slug first, then by id
    const article = await prisma.article.findFirst({
      where: {
        OR: [{ slug: id }, { id }],
        deletedAt: null,
      },
      include: {
        author: { select: { id: true, name: true, image: true } },
        category: { select: { id: true, name: true, slug: true } },
        tags: { select: { id: true, name: true, slug: true } },
        comments: {
          where: { deletedAt: null, parentId: null },
          include: {
            author: { select: { id: true, name: true, image: true } },
            replies: {
              where: { deletedAt: null },
              include: {
                author: { select: { id: true, name: true, image: true } },
                replies: {
                  where: { deletedAt: null },
                  include: {
                    author: { select: { id: true, name: true, image: true } },
                  },
                  orderBy: { createdAt: "asc" },
                },
              },
              orderBy: { createdAt: "asc" },
            },
          },
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!article) {
      return NextResponse.json(
        { success: false, error: "文章不存在" },
        { status: 404 }
      );
    }

    // Increment view count
    await prisma.article.update({
      where: { id: article.id },
      data: { viewCount: { increment: 1 } },
    });

    return NextResponse.json({ success: true, data: article });
  } catch (error) {
    console.error("Article GET error:", error);
    return NextResponse.json(
      { success: false, error: "获取文章失败" },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "请先登录" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const article = await prisma.article.findUnique({ where: { id } });

    if (!article) {
      return NextResponse.json(
        { success: false, error: "文章不存在" },
        { status: 404 }
      );
    }

    if (article.authorId !== session.user.id && session.user.role !== "ADMIN") {
      return NextResponse.json(
        { success: false, error: "没有编辑权限" },
        { status: 403 }
      );
    }

    const body = await req.json();
    const validated = updateArticleSchema.parse(body);

    const updated = await prisma.article.update({
      where: { id },
      data: {
        ...validated,
        publishedAt:
          validated.status === "PUBLISHED" && !article.publishedAt
            ? new Date()
            : article.publishedAt,
        ...(validated.tagIds
          ? { tags: { set: validated.tagIds.map((tid) => ({ id: tid })) } }
          : {}),
      },
      include: {
        author: { select: { id: true, name: true, image: true } },
        category: { select: { id: true, name: true, slug: true } },
        tags: { select: { id: true, name: true, slug: true } },
      },
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("Article PUT error:", error);
    return NextResponse.json(
      { success: false, error: "更新文章失败" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "请先登录" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const article = await prisma.article.findUnique({ where: { id } });

    if (!article) {
      return NextResponse.json(
        { success: false, error: "文章不存在" },
        { status: 404 }
      );
    }

    if (article.authorId !== session.user.id && session.user.role !== "ADMIN") {
      return NextResponse.json(
        { success: false, error: "没有删除权限" },
        { status: 403 }
      );
    }

    // Soft delete
    await prisma.article.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Article DELETE error:", error);
    return NextResponse.json(
      { success: false, error: "删除文章失败" },
      { status: 500 }
    );
  }
}
