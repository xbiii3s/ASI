import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    const project = await prisma.aIProject.findFirst({
      where: { OR: [{ slug }, { id: slug }] },
      include: {
        fundings: { orderBy: { date: "desc" } },
      },
    });

    if (!project) {
      return NextResponse.json(
        { success: false, error: "项目不存在" },
        { status: 404 }
      );
    }

    await prisma.aIProject.update({
      where: { id: project.id },
      data: { viewCount: { increment: 1 } },
    });

    return NextResponse.json({ success: true, data: project });
  } catch (error) {
    console.error("Project GET error:", error);
    return NextResponse.json(
      { success: false, error: "获取项目失败" },
      { status: 500 }
    );
  }
}
