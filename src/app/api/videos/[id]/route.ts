import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const video = await prisma.video.findUnique({ where: { id } });

    if (!video) {
      return NextResponse.json(
        { success: false, error: "视频不存在" },
        { status: 404 }
      );
    }

    await prisma.video.update({
      where: { id },
      data: { viewCount: { increment: 1 } },
    });

    return NextResponse.json({ success: true, data: video });
  } catch (error) {
    console.error("Video GET error:", error);
    return NextResponse.json(
      { success: false, error: "获取视频失败" },
      { status: 500 }
    );
  }
}
