import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const post = await prisma.post.findUnique({
      where: { id, deletedAt: null },
      include: {
        author: { select: { id: true, name: true, image: true } },
        topic: { select: { id: true, name: true, slug: true } },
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
                  orderBy: { createdAt: "asc" as const },
                },
              },
              orderBy: { createdAt: "asc" as const },
            },
          },
          orderBy: { createdAt: "desc" as const },
        },
        _count: { select: { comments: true, likes: true } },
      },
    });

    if (!post) {
      return NextResponse.json(
        { success: false, error: "帖子不存在" },
        { status: 404 }
      );
    }

    await prisma.post.update({
      where: { id },
      data: { viewCount: { increment: 1 } },
    });

    return NextResponse.json({ success: true, data: post });
  } catch (error) {
    console.error("Post GET error:", error);
    return NextResponse.json(
      { success: false, error: "获取帖子失败" },
      { status: 500 }
    );
  }
}
