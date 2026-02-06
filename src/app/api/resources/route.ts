import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const resources = await prisma.resource.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        author: { select: { id: true, name: true, image: true } },
      },
    });

    return NextResponse.json({ success: true, data: resources });
  } catch (error) {
    console.error("Resources GET error:", error);
    return NextResponse.json(
      { success: false, error: "获取资源失败" },
      { status: 500 }
    );
  }
}
