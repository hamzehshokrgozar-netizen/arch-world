import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const cookieHeader =
      request.headers.get("cookie") ?? "";

    const match = cookieHeader.match(
      /(?:^|;\s*)arch_world_session=([^;]+)/
    );

    const sessionToken = match?.[1];

    if (!sessionToken) {
      return NextResponse.json(
        {
          authenticated: false,
        },
        { status: 401 }
      );
    }

    const session = await prisma.session.findUnique({
      where: {
        sessionToken,
      },
      include: {
        user: {
          include: {
            profile: true,
            professionalProfile: {
              include: {
                roles: true,
                skills: true,
                educations: true,
                experiences: true,
                links: true,
              },
            },
          },
        },
      },
    });

    if (!session) {
      return NextResponse.json(
        {
          authenticated: false,
        },
        { status: 401 }
      );
    }

    if (session.expires < new Date()) {
      await prisma.session.delete({
        where: {
          sessionToken,
        },
      });

      return NextResponse.json(
        {
          authenticated: false,
        },
        { status: 401 }
      );
    }

    const { passwordHash: _passwordHash, ...safeUser } = session.user;
return NextResponse.json({
  authenticated: true,
  user: safeUser,
});
  } catch (error) {
    console.error("ME_ERROR", error);

    return NextResponse.json(
      {
        error: "Unable to load session.",
      },
      { status: 500 }
    );
  }
}
