import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const columns = await prisma.column.findMany({
      include: {
        author: { select: { id: true, name: true, image: true, bio: true } },
      },
      orderBy: { followerCount: "desc" },
    });

    return NextResponse.json({ success: true, data: columns });
  } catch (error) {
    console.error("Columns GET error:", error);
    return NextResponse.json(
      { success: false, error: "获取专栏列表失败" },
      { status: 500 }
    );
  }
}
