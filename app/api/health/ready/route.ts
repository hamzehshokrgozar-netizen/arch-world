import { NextResponse } from "next/server";
import { getServerEnv } from "../../../../lib/config/env";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    getServerEnv({ requireDatabase: true });
  } catch {
    return NextResponse.json(
      {
        status: "not_ready",
        checks: {
          database: "configuration_missing_or_invalid",
        },
      },
      {
        status: 503,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  }

  try {
    const { prisma } = await import("../../../../lib/prisma");

    await prisma.$queryRaw`SELECT 1`;

    return NextResponse.json(
      {
        status: "ready",
        checks: {
          database: "connected",
        },
        timestamp: new Date().toISOString(),
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  } catch {
    return NextResponse.json(
      {
        status: "not_ready",
        checks: {
          database: "unavailable",
        },
      },
      {
        status: 503,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  }
}
