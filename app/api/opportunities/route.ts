import { NextResponse } from "next/server";
import { getPublicCompetitionOpportunities } from "@/lib/arch-world/opportunities/competition-source";

const SUPPORTED_LOCALES = new Set(["fa", "en", "tr", "ar"]);

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const requestedLocale = searchParams.get("locale") ?? "en";
    const locale = SUPPORTED_LOCALES.has(requestedLocale)
      ? requestedLocale
      : "en";

    const rawLimit = Number(searchParams.get("limit") ?? "50");
    const limit = Number.isFinite(rawLimit)
      ? Math.min(Math.max(Math.floor(rawLimit), 1), 100)
      : 50;

    const category = searchParams.get("category");

    let items = await getPublicCompetitionOpportunities(locale, limit);

    if (category) {
      items = items.filter(
        (item) => item.category.toLowerCase() === category.toLowerCase(),
      );
    }

    return NextResponse.json(
      {
        success: true,
        contractVersion: "1.0.0",
        items,
        count: items.length,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      },
    );
  } catch (error) {
    console.error("OPPORTUNITIES_GET_ERROR", error);

    return NextResponse.json(
      { success: false, error: "Unable to load opportunities." },
      { status: 500 },
    );
  }
}