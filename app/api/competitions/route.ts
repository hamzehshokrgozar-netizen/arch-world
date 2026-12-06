import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function getSessionToken(request: Request) {
  const cookieHeader =
    request.headers.get("cookie") ?? "";

  const match = cookieHeader.match(
    /(?:^|;\s*)arch_world_session=([^;]+)/
  );

  return match?.[1]
    ? decodeURIComponent(match[1])
    : null;
}

async function getCurrentUser(request: Request) {
  const sessionToken =
    getSessionToken(request);

  if (!sessionToken) {
    return null;
  }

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

/*
 * GET
 *
 * Public competition discovery.
 * Draft / review / suspended competitions
 * are not exposed publicly.
 */
export async function GET(request: Request) {
  try {
    const { searchParams } =
      new URL(request.url);

    const category =
      searchParams.get("category");

    const country =
      searchParams.get("country");

    const featured =
      searchParams.get("featured");

    const where = {
      access: "OPEN" as const,
      status: {
        in: [
          "PUBLISHED" as const,
          "REGISTRATION_OPEN" as const,
          "SUBMISSION_OPEN" as const,
          "SUBMISSION_CLOSED" as const,
          "JUDGING" as const,
          "RESULTS_PUBLISHED" as const,
        ],
      },

      ...(category
        ? {
            category:
              category as any,
          }
        : {}),

      ...(country
        ? {
            country,
          }
        : {}),

      ...(featured === "true"
        ? {
            featured: true,
          }
        : {}),
    };

    const competitions =
      await prisma.competition.findMany({
        where,

        orderBy: [
          {
            featured: "desc",
          },
          {
            publishedAt: "desc",
          },
          {
            createdAt: "desc",
          },
        ],

        include: {
          organization: {
            select: {
              id: true,
              name: true,
              slug: true,
              logoUrl: true,
              country: true,
              city: true,
              verificationStatus: true,
            },
          },

          rules: {
            orderBy: {
              sortOrder: "asc",
            },
          },

          timelines: {
            orderBy: {
              sortOrder: "asc",
            },
          },

          prizes: {
            orderBy: {
              sortOrder: "asc",
            },
          },
        },
      });

    return NextResponse.json({
      success: true,
      competitions,
      count: competitions.length,
    });
  } catch (error) {
    console.error(
      "COMPETITIONS_GET_ERROR",
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to load competitions.",
      },
      {
        status: 500,
      }
    );
  }
}

/*
 * POST
 *
 * Create a competition for an organization.
 *
 * For v1, only the organization owner can create
 * a competition. Organization-member permissions
 * can be expanded in the organizer engine.
 */
export async function POST(request: Request) {
  try {
    const user =
      await getCurrentUser(request);

    if (!user) {
      return NextResponse.json(
        {
          error: "Authentication required.",
        },
        {
          status: 401,
        }
      );
    }

    const body =
      await request.json();

    const organizationId =
      typeof body?.organizationId === "string"
        ? body.organizationId.trim()
        : "";

    if (!organizationId) {
      return NextResponse.json(
        {
          error:
            "organizationId is required.",
        },
        {
          status: 400,
        }
      );
    }

    const organization =
      await prisma.organization.findFirst({
        where: {
          id: organizationId,
          ownerId: user.id,
        },
      });

    if (!organization) {
      return NextResponse.json(
        {
          error:
            "You do not own this organization.",
        },
        {
          status: 403,
        }
      );
    }

    const title =
      String(body.title ?? "").trim();

    const slug =
      String(body.slug ?? "").trim();

    if (!title || !slug) {
      return NextResponse.json(
        {
          error:
            "title and slug are required.",
        },
        {
          status: 400,
        }
      );
    }

    const existing =
      await prisma.competition.findUnique({
        where: {
          slug,
        },
      });

    if (existing) {
      return NextResponse.json(
        {
          error:
            "A competition with this slug already exists.",
        },
        {
          status: 409,
        }
      );
    }

    const isFree =
      body.isFree !== false;

    const entryFee =
      isFree
        ? null
        : body.entryFee !== undefined &&
          body.entryFee !== null &&
          body.entryFee !== ""
          ? Number(body.entryFee)
          : null;

    if (!isFree &&
        (entryFee === null ||
          !Number.isFinite(entryFee) ||
          entryFee < 0)) {
      return NextResponse.json(
        {
          error:
            "A valid entryFee is required for paid competitions.",
        },
        {
          status: 400,
        }
      );
    }

    const competition =
      await prisma.competition.create({
        data: {
          organizationId,

          title,

          slug,

          shortDescription:
            body.shortDescription
              ? String(
                  body.shortDescription
                ).trim()
              : null,

          description:
            body.description
              ? String(
                  body.description
                ).trim()
              : null,

          coverImageUrl:
            body.coverImageUrl
              ? String(
                  body.coverImageUrl
                ).trim()
              : null,

          category:
            body.category ?? "ARCHITECTURE",

          participationType:
            body.participationType ??
            "BOTH",

          access:
            body.access ?? "OPEN",

          location:
            body.location
              ? String(
                  body.location
                ).trim()
              : null,

          country:
            body.country
              ? String(
                  body.country
                ).trim()
              : null,

          status: "DRAFT",

          isFree,

          entryFee,

          currency:
            body.currency
              ? String(
                  body.currency
                ).trim().toUpperCase()
              : "IRR",

          featured: false,
        },

        include: {
          organization: {
            select: {
              id: true,
              name: true,
              slug: true,
            },
          },
        },
      });

    return NextResponse.json(
      {
        success: true,
        competition,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "COMPETITION_CREATE_ERROR",
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to create competition.",
      },
      {
        status: 500,
      }
    );
  }
}