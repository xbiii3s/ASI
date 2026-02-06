import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { z } from "zod";

const likeSchema = z.object({
  targetId: z.string().min(1),
  targetType: z.enum(["article", "video", "post", "resource"]),
});

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "请先登录" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { targetId, targetType } = likeSchema.parse(body);

    const fieldMap = {
      article: "articleId",
      video: "videoId",
      post: "postId",
      resource: "resourceId",
    } as const;

    const field = fieldMap[targetType];

    // Check if already liked
    const existing = await prisma.like.findFirst({
      where: {
        userId: session.user.id,
        [field]: targetId,
      },
    });

    if (existing) {
      // Unlike
      await prisma.$transaction(async (tx) => {
        await tx.like.delete({ where: { id: existing.id } });

        const model = targetType === "article" ? tx.article
          : targetType === "video" ? tx.video
          : targetType === "post" ? tx.post
          : tx.resource;

        await (model as typeof tx.article).update({
          where: { id: targetId },
          data: { likeCount: { decrement: 1 } },
        });
      });

      return NextResponse.json({ success: true, data: { liked: false } });
    }

    // Like
    await prisma.$transaction(async (tx) => {
      await tx.like.create({
        data: {
          userId: session.user.id,
          [field]: targetId,
        },
      });

      const model = targetType === "article" ? tx.article
        : targetType === "video" ? tx.video
        : targetType === "post" ? tx.post
        : tx.resource;

      await (model as typeof tx.article).update({
        where: { id: targetId },
        data: { likeCount: { increment: 1 } },
      });
    });

    return NextResponse.json({ success: true, data: { liked: true } });
  } catch (error) {
    console.error("Like POST error:", error);
    return NextResponse.json(
      { success: false, error: "操作失败" },
      { status: 500 }
    );
  }
}
