
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _request: Request,
  {
    params,
  }: {
    params: Promise<{ username: string }>;
  }
) {
  try {
    const { username } = await params;

    const cleanUsername = decodeURIComponent(username).trim();

    if (!cleanUsername) {
      return NextResponse.json(
        {
          error: "Username is required.",
        },
        {
          status: 400,
        }
      );
    }

    const user = await prisma.user.findFirst({
      where: {
        status: "ACTIVE",
        profile: {
          username: cleanUsername,
        },
      },
      select: {
        id: true,
        createdAt: true,
        profile: {
          select: {
            username: true,
            displayName: true,
            headline: true,
            firstName: true,
            lastName: true,
            avatarUrl: true,
            bio: true,
            country: true,
            city: true,
            website: true,
            instagram: true,
            linkedin: true,
            education: true,
            experience: true,
            skills: true,
          },
        },
        professionalProfile: {
          select: {
            professionalTitle: true,
            summary: true,
            yearsOfExperience: true,
            verificationStatus: true,
            verificationLevel: true,
            verifiedAt: true,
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
            educations: {
              select: {
                institution: true,
                degree: true,
                field: true,
                startYear: true,
                endYear: true,
                description: true,
              },
              orderBy: {
                sortOrder: "asc",
              },
            },
            experiences: {
              select: {
                organization: true,
                position: true,
                location: true,
                startDate: true,
                endDate: true,
                isCurrent: true,
                description: true,
              },
              orderBy: {
                sortOrder: "asc",
              },
            },
            links: {
              select: {
                label: true,
                url: true,
              },
              orderBy: {
                sortOrder: "asc",
              },
            },
          },
        },
      },
    });

    if (!user) {
      return NextResponse.json(
        {
          error: "Professional profile not found.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      profile: user,
    });
  } catch (error) {
    console.error("PUBLIC_PROFILE_GET_ERROR", error);

    return NextResponse.json(
      {
        error: "Unable to load professional profile.",
      },
      {
        status: 500,
      }
    );
  }
}

