import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const key = searchParams.get("key");

    if (!key) {
      return NextResponse.json(
        { error: "Setting key is required." },
        { status: 400 }
      );
    }

    const setting = await prisma.siteSetting.findUnique({
      where: { key },
    });

    return NextResponse.json({
      success: true,
      setting,
    });
  } catch (error) {
    console.error("PUBLIC_SITE_SETTINGS_GET_ERROR", error);

    return NextResponse.json(
      { error: "Failed to load site setting." },
      { status: 500 }
    );
  }
}
