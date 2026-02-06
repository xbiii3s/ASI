import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const topics = await prisma.topic.findMany({
      orderBy: { sortOrder: "asc" },
    });
    return NextResponse.json({ success: true, data: topics });
  } catch (error) {
    console.error("Topics GET error:", error);
    return NextResponse.json(
      { success: false, error: "获取话题失败" },
      { status: 500 }
    );
  }
}
