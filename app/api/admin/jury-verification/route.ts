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

  if (!session || session.expires < new Date()) {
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

    if (user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Administrator access required." },
        { status: 403 }
      );
    }

    const requests = await prisma.verificationRequest.findMany({
      where: {
        entityType: "JURY_PROFILE",
        status: {
          in: ["PENDING", "UNDER_REVIEW"],
        },
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            profile: true,
            juryProfile: true,
          },
        },
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    return NextResponse.json({
      success: true,
      requests,
    });
  } catch (error) {
    console.error("ADMIN_JURY_VERIFICATION_GET_ERROR", error);

    return NextResponse.json(
      {
        error: "Unable to load verification requests.",
      },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const user = await getCurrentUser(request);

    if (!user) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      );
    }

    if (user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Administrator access required." },
        { status: 403 }
      );
    }

    const body = await request.json();

    const requestId = body?.requestId;
    const action = body?.action;
    const reviewerNote =
      typeof body?.reviewerNote === "string"
        ? body.reviewerNote.trim()
        : null;

    if (!requestId) {
      return NextResponse.json(
        { error: "requestId is required." },
        { status: 400 }
      );
    }

    if (!["APPROVE", "REJECT", "REVIEW"].includes(action)) {
      return NextResponse.json(
        { error: "Invalid review action." },
        { status: 400 }
      );
    }

    const verificationRequest =
      await prisma.verificationRequest.findUnique({
        where: {
          id: requestId,
        },
      });

    if (!verificationRequest) {
      return NextResponse.json(
        { error: "Verification request not found." },
        { status: 404 }
      );
    }

    if (verificationRequest.entityType !== "JURY_PROFILE") {
      return NextResponse.json(
        { error: "This is not a jury verification request." },
        { status: 400 }
      );
    }

    if (action === "REVIEW") {
      const updated =
        await prisma.verificationRequest.update({
          where: {
            id: requestId,
          },
          data: {
            status: "UNDER_REVIEW",
            reviewerId: user.id,
            reviewedAt: new Date(),
            reviewerNote,
          },
        });

      return NextResponse.json({
        success: true,
        request: updated,
      });
    }

    if (action === "APPROVE") {
      const updated =
        await prisma.verificationRequest.update({
          where: {
            id: requestId,
          },
          data: {
            status: "APPROVED",
            reviewerId: user.id,
            reviewedAt: new Date(),
            reviewerNote,
          },
        });

      await prisma.juryMember.update({
        where: {
          userId: verificationRequest.userId,
        },
        data: {
          verificationStatus: "VERIFIED",
          verifiedAt: new Date(),
        },
      });

      return NextResponse.json({
        success: true,
        request: updated,
      });
    }

    const updated =
      await prisma.verificationRequest.update({
        where: {
          id: requestId,
        },
        data: {
          status: "REJECTED",
          reviewerId: user.id,
          reviewedAt: new Date(),
          reviewerNote,
        },
      });

    await prisma.juryMember.update({
      where: {
        userId: verificationRequest.userId,
      },
      data: {
        verificationStatus: "REJECTED",
        verifiedAt: null,
      },
    });

    return NextResponse.json({
      success: true,
      request: updated,
    });
  } catch (error) {
    console.error("ADMIN_JURY_VERIFICATION_PATCH_ERROR", error);

    return NextResponse.json(
      {
        error: "Unable to review verification request.",
      },
      { status: 500 }
    );
  }
}

