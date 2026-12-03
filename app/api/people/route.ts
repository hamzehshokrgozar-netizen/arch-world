import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const search = searchParams.get("search")?.trim() ?? "";
    const role = searchParams.get("role")?.trim() ?? "";
    const verified = searchParams.get("verified")?.trim() ?? "";

    const andConditions: any[] = [
      {
        profile: {
          isNot: null,
        },
      },
    ];

    if (role) {
      andConditions.push({
        professionalProfile: {
          roles: {
            some: {
              role: role as any,
            },
          },
        },
      });
    }

    if (verified === "true") {
      andConditions.push({
        professionalProfile: {
          verificationStatus: "VERIFIED",
        },
      });
    }

    if (search) {
      andConditions.push({
        OR: [
          {
            profile: {
              username: {
                contains: search,
                mode: "insensitive",
              },
            },
          },
          {
            profile: {
              displayName: {
                contains: search,
                mode: "insensitive",
              },
            },
          },
          {
            profile: {
              firstName: {
                contains: search,
                mode: "insensitive",
              },
            },
          },
          {
            profile: {
              lastName: {
                contains: search,
                mode: "insensitive",
              },
            },
          },
          {
            profile: {
              headline: {
                contains: search,
                mode: "insensitive",
              },
            },
          },
          {
            professionalProfile: {
              professionalTitle: {
                contains: search,
                mode: "insensitive",
              },
            },
          },
          {
            professionalProfile: {
              skills: {
                some: {
                  name: {
                    contains: search,
                    mode: "insensitive",
                  },
                },
              },
            },
          },
        ],
      });
    }

    const users = await prisma.user.findMany({
      where: {
        status: "ACTIVE",
        AND: andConditions,
      },

      select: {
        id: true,
        createdAt: true,

        profile: {
          select: {
            username: true,
            displayName: true,
            firstName: true,
            lastName: true,
            avatarUrl: true,
            headline: true,
            country: true,
            city: true,
          },
        },

        professionalProfile: {
          select: {
            professionalTitle: true,
            yearsOfExperience: true,
            verificationStatus: true,
            verificationLevel: true,

            roles: {
              select: {
                role: true,
                isPrimary: true,
              },
            },

            skills: {
              select: {
                name: true,
                level: true,
              },
            },
          },
        },
      },

      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      success: true,
      people: users,
    });
  } catch (error) {
    console.error("PEOPLE_GET_ERROR", error);

    return NextResponse.json(
      {
        error: "Unable to load people.",
      },
      {
        status: 500,
      }
    );
  }
}