import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { z } from "zod";

const followSchema = z.object({
  followingId: z.string().min(1),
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
    const { followingId } = followSchema.parse(body);

    if (followingId === session.user.id) {
      return NextResponse.json(
        { success: false, error: "不能关注自己" },
        { status: 400 }
      );
    }

    const existing = await prisma.follow.findUnique({
      where: {
        followerId_followingId: {
          followerId: session.user.id,
          followingId,
        },
      },
    });

    if (existing) {
      // Unfollow
      await prisma.$transaction(async (tx) => {
        await tx.follow.delete({ where: { id: existing.id } });
        await tx.column.updateMany({
          where: { authorId: followingId },
          data: { followerCount: { decrement: 1 } },
        });
      });
      return NextResponse.json({ success: true, data: { following: false } });
    }

    // Follow
    await prisma.$transaction(async (tx) => {
      await tx.follow.create({
        data: {
          followerId: session.user.id,
          followingId,
        },
      });
      await tx.column.updateMany({
        where: { authorId: followingId },
        data: { followerCount: { increment: 1 } },
      });
    });

    return NextResponse.json({ success: true, data: { following: true } });
  } catch (error) {
    console.error("Follow POST error:", error);
    return NextResponse.json(
      { success: false, error: "操作失败" },
      { status: 500 }
    );
  }
}
