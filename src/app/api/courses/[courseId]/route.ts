import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }
) {
  try {
    const { courseId } = await params;

    const course = await prisma.course.findFirst({
      where: { OR: [{ id: courseId }, { slug: courseId }] },
      include: {
        author: { select: { id: true, name: true, image: true } },
        chapters: { orderBy: { sortOrder: "asc" } },
      },
    });

    if (!course) {
      return NextResponse.json(
        { success: false, error: "课程不存在" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: course });
  } catch (error) {
    console.error("Course GET error:", error);
    return NextResponse.json(
      { success: false, error: "获取课程失败" },
      { status: 500 }
    );
  }
}
