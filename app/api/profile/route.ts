
import { NextResponse } from "next/server";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

function getSessionToken(request: Request) {
  const cookieHeader =
    request.headers.get("cookie") ?? "";

  const match = cookieHeader.match(
    /(?:^|;\s*)arch_world_session=([^;]+)/
  );

  return match?.[1] ?? null;
}

async function getSession(request: Request) {
  const sessionToken = getSessionToken(request);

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

  return session;
}

export async function GET(request: Request) {
  try {
    const session = await getSession(request);

    if (!session) {
      return NextResponse.json(
        {
          error: "Not authenticated.",
        },
        {
          status: 401,
        }
      );
    }

    const user =
      await prisma.user.findUnique({
        where: {
          id: session.userId,
        },
        include: {
          profile: true,

          professionalProfile: {
            include: {
              roles: true,
              skills: true,
              educations: true,
              experiences: true,
              links: true,
              verificationRequests: true,
            },
          },

          juryProfile: true,
        },
      });

    if (!user) {
      return NextResponse.json(
        {
          error: "User not found.",
        },
        {
          status: 404,
        }
      );
    }

    const { passwordHash: _passwordHash, ...safeUser } = user;
return NextResponse.json({
  success: true,
  user: safeUser,
});
  } catch (error) {
    console.error(
      "PROFILE_GET_ERROR",
      error
    );

    return NextResponse.json(
      {
        error: "Unable to load profile.",
      },
      {
        status: 500,
      }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const session = await getSession(request);

    if (!session) {
      return NextResponse.json(
        {
          error: "Not authenticated.",
        },
        {
          status: 401,
        }
      );
    }

    const body = await request.json();

    const firstName =
      String(body.firstName ?? "").trim();

    const lastName =
      String(body.lastName ?? "").trim();

    const username =
      String(body.username ?? "").trim();

    const professionalTitle =
      String(
        body.professionalTitle ?? ""
      ).trim();

    const bio =
      String(body.bio ?? "").trim();

    const yearsOfExperience =
      body.yearsOfExperience === "" ||
      body.yearsOfExperience === null ||
      body.yearsOfExperience === undefined
        ? null
        : Number(body.yearsOfExperience);

    const skills = Array.isArray(
      body.skills
    )
      ? body.skills
          .map((skill: unknown) =>
            String(skill).trim()
          )
          .filter(Boolean)
      : [];

    const roles = Array.isArray(
      body.roles
    )
      ? body.roles
          .map((role: unknown) =>
            String(role).trim()
          )
          .filter(Boolean)
      : [];

    const education =
      body.education ?? {};

    const institution =
      String(
        education.institution ?? ""
      ).trim();

    const degree =
      String(
        education.degree ?? ""
      ).trim();

    const field =
      String(
        education.field ?? ""
      ).trim();

    const links =
      body.links ?? {};

    const website =
      String(
        links.website ?? ""
      ).trim();

    const linkedin =
      String(
        links.linkedin ?? ""
      ).trim();

    const instagram =
      String(
        links.instagram ?? ""
      ).trim();

    /*
     * Jury profile
     *
     * We only save the editable jury information
     * here. Verification is controlled separately
     * by ARCH.WORLD and cannot be changed by the user.
     */

    const isJury =
      body.isJury === true;

    const juryExpertise =
      String(
        body.juryExpertise ?? ""
      ).trim();

    const juryBio =
      String(
        body.juryBio ?? ""
      ).trim();

    const allowedRoles = new Set([
      "ARCHITECT",
      "URBAN_DESIGNER",
      "URBAN_PLANNER",
      "LANDSCAPE_ARCHITECT",
      "INTERIOR_DESIGNER",
      "STRUCTURAL_ENGINEER",
      "BIM_SPECIALIST",
      "RESEARCHER",
      "ACADEMIC",
      "DEVELOPER",
      "ENGINEER",
      "PHOTOGRAPHER",
      "JOURNALIST",
      "DESIGNER",
      "STUDENT",
      "ORGANIZER",
      "JURY",
      "OTHER",
    ]);

    const validRoles = roles.filter(
      (role: string) =>
        allowedRoles.has(role)
    );

    const updatedUser =
      await prisma.$transaction(
        async (tx: Prisma.TransactionClient) => {
          await tx.profile.upsert({
            where: {
              userId: session.userId,
            },

            update: {
              firstName:
                firstName || null,
              lastName:
                lastName || null,
              username:
                username || null,
              bio:
                bio || null,
            },

            create: {
              userId: session.userId,
              firstName:
                firstName || null,
              lastName:
                lastName || null,
              username:
                username || null,
              bio:
                bio || null,
            },
          });

          const professionalProfile =
            await tx.professionalProfile.upsert(
              {
                where: {
                  userId:
                    session.userId,
                },

                update: {
                  professionalTitle:
                    professionalTitle ||
                    null,

                  summary:
                    bio || null,

                  yearsOfExperience:
                    yearsOfExperience !==
                      null &&
                    Number.isFinite(
                      yearsOfExperience
                    )
                      ? yearsOfExperience
                      : null,
                },

                create: {
                  userId:
                    session.userId,

                  professionalTitle:
                    professionalTitle ||
                    null,

                  summary:
                    bio || null,

                  yearsOfExperience:
                    yearsOfExperience !==
                      null &&
                    Number.isFinite(
                      yearsOfExperience
                    )
                      ? yearsOfExperience
                      : null,
                },
              }
            );

          await tx.professionalSkill.deleteMany(
            {
              where: {
                professionalProfileId:
                  professionalProfile.id,
              },
            }
          );

          if (skills.length > 0) {
            await tx.professionalSkill.createMany(
              {
                data: skills.map(
                  (name: string) => ({
                    professionalProfileId:
                      professionalProfile.id,

                    name,
                  })
                ),

                skipDuplicates: true,
              }
            );
          }

          await tx.professionalProfileRole.deleteMany(
            {
              where: {
                professionalProfileId:
                  professionalProfile.id,
              },
            }
          );

          if (validRoles.length > 0) {
            await tx.professionalProfileRole.createMany(
              {
                data: validRoles.map(
                  (
                    role: string,
                    index: number
                  ) => ({
                    professionalProfileId:
                      professionalProfile.id,

                    role:
                      role as any,

                    isPrimary:
                      index === 0,
                  })
                ),

                skipDuplicates: true,
              }
            );
          }

          await tx.professionalEducation.deleteMany(
            {
              where: {
                professionalProfileId:
                  professionalProfile.id,
              },
            }
          );

          if (institution) {
            await tx.professionalEducation.create(
              {
                data: {
                  professionalProfileId:
                    professionalProfile.id,

                  institution,

                  degree:
                    degree || null,

                  field:
                    field || null,

                  sortOrder: 0,
                },
              }
            );
          }

          await tx.professionalLink.deleteMany(
            {
              where: {
                professionalProfileId:
                  professionalProfile.id,
              },
            }
          );

          const linkData = [
            {
              label: "Website",
              url: website,
              sortOrder: 0,
            },

            {
              label: "LinkedIn",
              url: linkedin,
              sortOrder: 1,
            },

            {
              label: "Instagram",
              url: instagram,
              sortOrder: 2,
            },
          ].filter(
            (link) => link.url
          );

          if (linkData.length > 0) {
            await tx.professionalLink.createMany(
              {
                data: linkData.map(
                  (link) => ({
                    professionalProfileId:
                      professionalProfile.id,

                    label: link.label,

                    url: link.url,

                    sortOrder:
                      link.sortOrder,
                  })
                ),
              }
            );
          }

          /*
           * JURY PROFILE
           *
           * Important:
           * verificationStatus is NEVER accepted
           * from the client.
           *
           * A user can create/edit the jury profile,
           * but ARCH.WORLD controls verification.
           */

          if (isJury) {
            await tx.juryMember.upsert({
              where: {
                userId:
                  session.userId,
              },

              update: {
                expertise:
                  juryExpertise ||
                  null,

                bio:
                  juryBio ||
                  null,
              },

              create: {
                userId:
                  session.userId,

                expertise:
                  juryExpertise ||
                  null,

                bio:
                  juryBio ||
                  null,
              },
            });
          }

          /*
           * If the user is not acting as a jury member,
           * we do NOT delete an existing JuryMember.
           *
           * This preserves the professional history.
           */

          return tx.user.findUnique({
            where: {
              id: session.userId,
            },

            include: {
              profile: true,

              professionalProfile: {
                include: {
                  roles: true,
                  skills: true,
                  educations: true,
                  experiences: true,
                  links: true,
                  verificationRequests:
                    true,
                },
              },

              juryProfile: true,
            },
          });
        }
      );

    if (!updatedUser) {
      return NextResponse.json(
        { error: "User not found." },
        { status: 404 }
      );
    }

    const { passwordHash: _passwordHash, ...safeUpdatedUser } = updatedUser;

    return NextResponse.json({
      success: true,
      message: "Profile saved successfully.",
      user: safeUpdatedUser,
    });
  } catch (error) {
    console.error(
      "PROFILE_PUT_ERROR",
      error
    );

    return NextResponse.json(
      {
        error: "Unable to save profile.",
      },
      {
        status: 500,
      }
    );
  }
}



