import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

async function getCurrentUser(request: Request) {
  const cookieHeader = request.headers.get("cookie") ?? "";

  const sessionMatch = cookieHeader.match(
    /(?:^|;\s*)arch_world_session=([^;]+)/
  );

  if (!sessionMatch) {
    return null;
  }

  const sessionToken = decodeURIComponent(sessionMatch[1]);

  const session = await prisma.session.findUnique({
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
    return null;
  }

  if (session.user.status !== "ACTIVE") {
    return null;
  }

  return session.user;
}

export async function GET(request: Request) {
  try {
    const user = await getCurrentUser(request);

    if (!user) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      );
    }

    const juryProfile = await prisma.juryMember.findUnique({
      where: {
        userId: user.id,
      },
    });

    if (!juryProfile) {
      return NextResponse.json(
        {
          error: "Jury profile not found.",
        },
        { status: 404 }
      );
    }

    const requests = await prisma.verificationRequest.findMany({
      where: {
        userId: user.id,
        entityType: "JURY_PROFILE",
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      success: true,
      juryProfile,
      requests,
    });
  } catch (error) {
    console.error("JURY_VERIFICATION_GET_ERROR", error);

    return NextResponse.json(
      {
        error: "Unable to load jury verification requests.",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser(request);

    if (!user) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      );
    }

    const juryProfile = await prisma.juryMember.findUnique({
      where: {
        userId: user.id,
      },
    });

    if (!juryProfile) {
      return NextResponse.json(
        {
          error: "Create your jury profile first.",
        },
        { status: 400 }
      );
    }

    if (juryProfile.verificationStatus === "VERIFIED") {
      return NextResponse.json(
        {
          error: "Your jury profile is already verified.",
        },
        { status: 400 }
      );
    }

    const existingRequest =
      await prisma.verificationRequest.findFirst({
        where: {
          userId: user.id,
          entityType: "JURY_PROFILE",
          status: {
            in: ["PENDING", "UNDER_REVIEW"],
          },
        },
        orderBy: {
          createdAt: "desc",
        },
      });

    if (existingRequest) {
      return NextResponse.json(
        {
          error: "You already have a verification request under review.",
          request: existingRequest,
        },
        { status: 409 }
      );
    }

    const body = await request.json().catch(() => ({}));

    const requestedLevel =
      body?.requestedLevel === "EXPERT"
        ? "EXPERT"
        : body?.requestedLevel === "PROFESSIONAL"
        ? "PROFESSIONAL"
        : "BASIC";

    const verificationRequest =
      await prisma.verificationRequest.create({
        data: {
          userId: user.id,
          entityType: "JURY_PROFILE",
          status: "PENDING",
          requestedLevel,
        },
      });

    await prisma.juryMember.update({
      where: {
        id: juryProfile.id,
      },
      data: {
        verificationStatus: "PENDING",
        verifiedAt: null,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Jury verification request submitted successfully.",
        request: verificationRequest,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("JURY_VERIFICATION_POST_ERROR", error);

    return NextResponse.json(
      {
        error: "Unable to submit jury verification request.",
      },
      { status: 500 }
    );
  }
}

