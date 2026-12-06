import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const PUBLIC_STATUSES = [
  "PUBLISHED",
  "REGISTRATION_OPEN",
  "SUBMISSION_OPEN",
  "SUBMISSION_CLOSED",
  "JUDGING",
  "RESULTS_PUBLISHED",
] as const;

export async function GET(
  request: Request,
  context: {
    params: Promise<{
      id: string;
    }>;
  }
) {
  try {
    const { id } = await context.params;

    const competition =
      await prisma.competition.findFirst({
        where: {
          access: "OPEN",
          status: { in: [...PUBLIC_STATUSES] },
          OR: [
            {
              id,
            },
            {
              slug: id,
            },
          ],
        },

        include: {
          organization: {
            select: {
              id: true,
              name: true,
              slug: true,
              logoUrl: true,
              description: true,
              website: true,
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

          faqs: {
            orderBy: {
              sortOrder: "asc",
            },
          },
        },
      });

    if (!competition) {
      return NextResponse.json(
        {
          error: "Competition not found.",
        },
        {
          status: 404,
        }
      );
    }

    if (
      !PUBLIC_STATUSES.includes(
        competition.status as typeof PUBLIC_STATUSES[number]
      )
    ) {
      return NextResponse.json(
        {
          error:
            "Competition is not publicly available.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      competition,
    });
  } catch (error) {
    console.error(
      "COMPETITION_DETAIL_ERROR",
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to load competition.",
      },
      {
        status: 500,
      }
    );
  }
}