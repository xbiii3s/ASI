import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { z } from "zod";

const postQuerySchema = z.object({
  cursor: z.string().optional(),
  limit: z.coerce.number().min(1).max(50).default(20),
  topicId: z.string().optional(),
  type: z.enum(["DISCUSSION", "QUESTION", "SHARE", "POLL"]).optional(),
  sort: z.enum(["latest", "popular"]).default("latest"),
});

const createPostSchema = z.object({
  title: z.string().min(1).max(200),
  content: z.string().min(1),
  type: z.enum(["DISCUSSION", "QUESTION", "SHARE", "POLL"]).default("DISCUSSION"),
  topicId: z.string().min(1),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = postQuerySchema.parse({
      cursor: searchParams.get("cursor") || undefined,
      limit: searchParams.get("limit") || "20",
      topicId: searchParams.get("topicId") || undefined,
      type: searchParams.get("type") || undefined,
      sort: searchParams.get("sort") || "latest",
    });

    const where: Record<string, unknown> = { deletedAt: null };
    if (query.topicId) where.topicId = query.topicId;
    if (query.type) where.type = query.type;

    const orderBy = query.sort === "popular"
      ? { likeCount: "desc" as const }
      : { createdAt: "desc" as const };

    const posts = await prisma.post.findMany({
      where,
      orderBy,
      take: query.limit + 1,
      ...(query.cursor ? { cursor: { id: query.cursor }, skip: 1 } : {}),
      include: {
        author: { select: { id: true, name: true, image: true } },
        topic: { select: { id: true, name: true, slug: true } },
        _count: { select: { comments: true, likes: true } },
      },
    });

    const hasMore = posts.length > query.limit;
    const items = hasMore ? posts.slice(0, -1) : posts;
    const nextCursor = hasMore ? items[items.length - 1]?.id : undefined;

    return NextResponse.json({
      success: true,
      data: { items, nextCursor, hasMore },
    });
  } catch (error) {
    console.error("Posts GET error:", error);
    return NextResponse.json(
      { success: false, error: "获取帖子失败" },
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

    const body = await req.json();
    const validated = createPostSchema.parse(body);

    const post = await prisma.$transaction(async (tx) => {
      const newPost = await tx.post.create({
        data: {
          ...validated,
          authorId: session.user.id,
        },
        include: {
          author: { select: { id: true, name: true, image: true } },
          topic: { select: { id: true, name: true, slug: true } },
        },
      });

      await tx.topic.update({
        where: { id: validated.topicId },
        data: { postCount: { increment: 1 } },
      });

      return newPost;
    });

    return NextResponse.json({ success: true, data: post }, { status: 201 });
  } catch (error) {
    console.error("Post POST error:", error);
    return NextResponse.json(
      { success: false, error: "发帖失败" },
      { status: 500 }
    );
  }
}
