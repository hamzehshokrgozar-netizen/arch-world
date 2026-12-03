import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const cookieHeader =
      request.headers.get("cookie") ?? "";

    const match = cookieHeader.match(
      /(?:^|;\s*)arch_world_session=([^;]+)/
    );

    const sessionToken = match?.[1];

    if (sessionToken) {
      await prisma.session.deleteMany({
        where: {
          sessionToken,
        },
      });
    }

    const response = NextResponse.json({
      success: true,
    });

    response.cookies.set(
      "arch_world_session",
      "",
      {
        httpOnly: true,
        expires: new Date(0),
        path: "/",
      }
    );

    return response;
  } catch (error) {
    console.error("LOGOUT_ERROR", error);

    return NextResponse.json(
      {
        error: "Logout failed.",
      },
      { status: 500 }
    );
  }
}