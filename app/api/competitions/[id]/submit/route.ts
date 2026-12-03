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

function generateSubmissionCode() {
  const timestamp =
    Date.now().toString(36).toUpperCase();

  const random =
    Math.random()
      .toString(36)
      .substring(2, 7)
      .toUpperCase();

  return `SUB-${timestamp}-${random}`;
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
      "SUBMISSION_OPEN"
    ) {
      return NextResponse.json(
        {
          error:
            "Submission is not currently open.",
        },
        {
          status: 409,
        }
      );
    }

    const body =
      await request.json();

    const title =
      String(body?.title ?? "").trim();

    const description =
      body?.description
        ? String(
            body.description
          ).trim()
        : null;

    if (!title) {
      return NextResponse.json(
        {
          error:
            "Submission title is required.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * A participant can only submit through
     * their own registration.
     */
    const registration =
      await prisma.registration.findFirst({
        where: {
          competitionId: id,
          userId: user.id,
          status: "CONFIRMED",
        },
      });

    if (!registration) {
      return NextResponse.json(
        {
          error:
            "A confirmed registration is required before submission.",
        },
        {
          status: 403,
        }
      );
    }

    /*
     * Calculate the next version.
     */
    const latest =
      await prisma.submission.findFirst({
        where: {
          competitionId: id,

          OR: [
            {
              registrationId:
                registration.id,
            },

            ...(registration.teamId
              ? [
                  {
                    teamId:
                      registration.teamId,
                  },
                ]
              : []),
          ],
        },

        orderBy: {
          version: "desc",
        },

        select: {
          version: true,
        },
      });

    const version =
      (latest?.version ?? 0) + 1;

    const submissionCode =
      generateSubmissionCode();

    const submission =
      await prisma.submission.create({
        data: {
          competitionId: id,

          registrationId:
            registration.id,

          teamId:
            registration.teamId,

          submissionCode,

          title,

          description,

          status:
            "SUBMITTED",

          version,

          isAnonymous:
            body?.isAnonymous !== false,

          submittedAt:
            new Date(),

          lockedAt:
            new Date(),
        },

        include: {
          competition: {
            select: {
              id: true,
              title: true,
              slug: true,
            },
          },

          registration: {
            select: {
              id: true,
              participantCode: true,
            },
          },

          team: true,
        },
      });

    return NextResponse.json(
      {
        success: true,
        submission,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "COMPETITION_SUBMIT_ERROR",
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to submit competition entry.",
      },
      {
        status: 500,
      }
    );
  }
}