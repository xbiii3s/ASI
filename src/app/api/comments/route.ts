import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { createCommentSchema } from "@/lib/validations/comment";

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
    const validated = createCommentSchema.parse(body);

    if (!validated.articleId && !validated.postId) {
      return NextResponse.json(
        { success: false, error: "评论目标不能为空" },
        { status: 400 }
      );
    }

    const comment = await prisma.$transaction(async (tx) => {
      const newComment = await tx.comment.create({
        data: {
          content: validated.content,
          authorId: session.user.id,
          articleId: validated.articleId,
          postId: validated.postId,
          parentId: validated.parentId,
        },
        include: {
          author: { select: { id: true, name: true, image: true } },
        },
      });

      // Update comment count
      if (validated.articleId) {
        await tx.article.update({
          where: { id: validated.articleId },
          data: { commentCount: { increment: 1 } },
        });
      }
      if (validated.postId) {
        await tx.post.update({
          where: { id: validated.postId },
          data: { commentCount: { increment: 1 } },
        });
      }

      return newComment;
    });

    return NextResponse.json({ success: true, data: comment }, { status: 201 });
  } catch (error) {
    console.error("Comment POST error:", error);
    return NextResponse.json(
      { success: false, error: "发表评论失败" },
      { status: 500 }
    );
  }
}
