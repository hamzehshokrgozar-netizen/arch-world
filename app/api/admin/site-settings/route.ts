import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

async function getCurrentUser(request: Request) {
  const cookieHeader =
    request.headers.get("cookie") ?? "";

  const sessionMatch = cookieHeader.match(
    /(?:^|;\s*)arch_world_session=([^;]+)/
  );

  if (!sessionMatch) {
    return null;
  }

  const sessionToken =
    decodeURIComponent(sessionMatch[1]);

  const session =
    await prisma.session.findUnique({
      where: {
        sessionToken,
      },
      include: {
        user: true,
      },
    });

  if (!session) {
    return null;
  }

  if (session.expires < new Date()) {
    await prisma.session.deleteMany({
      where: {
        sessionToken,
      },
    });

    return null;
  }

  return session.user;
}

async function requireAdmin(request: Request) {
  const user =
    await getCurrentUser(request);

  if (!user) {
    return {
      user: null,
      response: NextResponse.json(
        {
          error: "Authentication required.",
        },
        {
          status: 401,
        }
      ),
    };
  }

  if (user.role !== "ADMIN") {
    return {
      user: null,
      response: NextResponse.json(
        {
          error:
            "Administrator access required.",
        },
        {
          status: 403,
        }
      ),
    };
  }

  return {
    user,
    response: null,
  };
}

export async function GET(request: Request) {
  try {
    const auth =
      await requireAdmin(request);

    if (auth.response) {
      return auth.response;
    }

    const { searchParams } =
      new URL(request.url);

    const key =
      searchParams.get("key");

    if (key) {
      const setting =
        await prisma.siteSetting.findUnique({
          where: {
            key,
          },
        });

      return NextResponse.json({
        success: true,
        setting,
      });
    }

    const settings =
      await prisma.siteSetting.findMany({
        orderBy: {
          key: "asc",
        },
      });

    return NextResponse.json({
      success: true,
      settings,
    });
  } catch (error) {
    console.error(
      "SITE_SETTINGS_GET_ERROR",
      error
    );

    return NextResponse.json(
      {
        error:
          "Failed to load site settings.",
      },
      {
        status: 500,
      }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const auth =
      await requireAdmin(request);

    if (auth.response) {
      return auth.response;
    }

    const body =
      await request.json();

    const key =
      typeof body?.key === "string"
        ? body.key.trim()
        : "";

    if (!key) {
      return NextResponse.json(
        {
          error:
            "Setting key is required.",
        },
        {
          status: 400,
        }
      );
    }

    const value =
      body?.value ?? {};

    const setting =
      await prisma.siteSetting.upsert({
        where: {
          key,
        },

        update: {
          value,
        },

        create: {
          key,
          value,
        },
      });

    return NextResponse.json({
      success: true,
      setting,
    });
  } catch (error) {
    console.error(
      "SITE_SETTINGS_PUT_ERROR",
      error
    );

    return NextResponse.json(
      {
        error:
          "Failed to save site setting.",
      },
      {
        status: 500,
      }
    );
  }
}