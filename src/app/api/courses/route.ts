import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const courses = await prisma.course.findMany({
      where: { isPublished: true },
      orderBy: { createdAt: "desc" },
      include: {
        author: { select: { id: true, name: true, image: true } },
        chapters: { orderBy: { sortOrder: "asc" } },
      },
    });

    return NextResponse.json({ success: true, data: courses });
  } catch (error) {
    console.error("Courses GET error:", error);
    return NextResponse.json(
      { success: false, error: "获取课程失败" },
      { status: 500 }
    );
  }
}
