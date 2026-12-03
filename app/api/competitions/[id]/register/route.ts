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

  return prisma.user.findUnique({
    where: {
      id: session.userId,
    },
  });
}

function generateParticipantCode() {
  const timestamp =
    Date.now().toString(36).toUpperCase();

  const random =
    Math.random()
      .toString(36)
      .substring(2, 7)
      .toUpperCase();

  return `AW-${timestamp}-${random}`;
}

export async function POST(
  request: Request,
  context: {
    params: Promise<{
      id: string;
    }>;
  }
) {
  try {
    const user =
      await getCurrentUser(request);

    if (!user) {
      return NextResponse.json(
        {
          error:
            "Authentication required.",
        },
        {
          status: 401,
        }
      );
    }

    const { id } =
      await context.params;

    const competition =
      await prisma.competition.findUnique({
        where: {
          id,
        },
      });

    if (!competition) {
      return NextResponse.json(
        {
          error:
            "Competition not found.",
        },
        {
          status: 404,
        }
      );
    }

    if (
      competition.status !==
      "REGISTRATION_OPEN"
    ) {
      return NextResponse.json(
        {
          error:
            "Registration is not currently open.",
        },
        {
          status: 409,
        }
      );
    }

    if (
      competition.access !==
      "OPEN"
    ) {
      return NextResponse.json(
        {
          error:
            "This competition is not open for public registration.",
        },
        {
          status: 403,
        }
      );
    }

    const existing =
      await prisma.registration.findUnique({
        where: {
          competitionId_userId: {
            competitionId: id,
            userId: user.id,
          },
        },
      });

    if (existing) {
      return NextResponse.json(
        {
          error:
            "You are already registered for this competition.",
          registration: existing,
        },
        {
          status: 409,
        }
      );
    }

    const body =
      await request.json().catch(
        () => ({})
      );

    const teamId =
      typeof body?.teamId === "string"
        ? body.teamId.trim()
        : null;

    if (
      competition.participationType ===
        "INDIVIDUAL" &&
      teamId
    ) {
      return NextResponse.json(
        {
          error:
            "This competition accepts individual participation only.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      competition.participationType ===
        "TEAM" &&
      !teamId
    ) {
      return NextResponse.json(
        {
          error:
            "A team is required for this competition.",
        },
        {
          status: 400,
        }
      );
    }

    if (teamId) {
      const team =
        await prisma.team.findFirst({
          where: {
            id: teamId,
            competitionId: id,
            createdById: user.id,
          },
        });

      if (!team) {
        return NextResponse.json(
          {
            error:
              "Team not found or you do not own this team.",
          },
          {
            status: 403,
          }
        );
      }
    }

    const participantCode =
      generateParticipantCode();

    const isFree =
      competition.isFree;

    const registration =
      await prisma.registration.create({
        data: {
          competitionId: id,

          userId: user.id,

          teamId,

          participantCode,

          status:
            isFree
              ? "CONFIRMED"
              : "PENDING",

          paymentStatus:
            isFree
              ? "SUCCESS"
              : "PENDING",

          confirmedAt:
            isFree
              ? new Date()
              : null,
        },

        include: {
          competition: {
            select: {
              id: true,
              title: true,
              slug: true,
              isFree: true,
              entryFee: true,
              currency: true,
            },
          },

          team: true,
        },
      });

    return NextResponse.json(
      {
        success: true,
        registration,
        nextStep:
          isFree
            ? "REGISTRATION_CONFIRMED"
            : "PAYMENT_REQUIRED",
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "COMPETITION_REGISTER_ERROR",
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to register for competition.",
      },
      {
        status: 500,
      }
    );
  }
}