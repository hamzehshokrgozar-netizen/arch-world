import Link from "next/link";
import CompetitionCard from "@/components/CompetitionCard";
import { headers } from "next/headers";
import { getMessages } from "@/lib/i18n/messages";
import type { Locale } from "@/lib/i18n/config";
import {
  AWPage,
  AWSection,
  AWContainer,
} from "@/lib/arch-world";

type Props = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{
    category?: string | string[];
  }>;
};

type CompetitionCategory =
  | "ARCHITECTURE"
  | "URBAN_DESIGN"
  | "URBAN_PLANNING"
  | "LANDSCAPE";

type ApiCompetition = {
  id: string;
  title: string;
  slug: string;
  shortDescription?: string | null;
  description?: string | null;
  category: string;
  participationType: string;
  access: string;
  location?: string | null;
  country?: string | null;
  status: string;
  isFree: boolean;
  entryFee?: string | number | null;
  currency: string;
  featured: boolean;
  publishedAt?: string | null;
};

type CompetitionsResponse = {
  success: boolean;
  competitions: ApiCompetition[];
};

const categoryLabels: Record<
  string,
  keyof ReturnType<typeof getMessages>["competitionsPage"]
> = {
  ARCHITECTURE: "architecture",
  URBAN_DESIGN: "urbanDesign",
  URBAN_PLANNING: "urbanPlanning",
  LANDSCAPE: "landscape",
};

const statusLabels: Record<
  string,
  keyof ReturnType<typeof getMessages>["competitionsPage"]
> = {
  PUBLISHED: "open",
  REGISTRATION_OPEN: "open",
  SUBMISSION_OPEN: "open",
  SUBMISSION_CLOSED: "upcoming",
  JUDGING: "upcoming",
  RESULTS_PUBLISHED: "upcoming",
};

const competitionCategoryFilters: Array<{
  value: CompetitionCategory | null;
  labelKey: keyof ReturnType<typeof getMessages>["competitionsPage"];
}> = [
  {
    value: null,
    labelKey: "all",
  },
  {
    value: "ARCHITECTURE",
    labelKey: "architecture",
  },
  {
    value: "URBAN_DESIGN",
    labelKey: "urbanDesign",
  },
  {
    value: "URBAN_PLANNING",
    labelKey: "urbanPlanning",
  },
  {
    value: "LANDSCAPE",
    labelKey: "landscape",
  },
];

const validCompetitionCategories = new Set<CompetitionCategory>(
  competitionCategoryFilters
    .map((filter) => filter.value)
    .filter(
      (value): value is CompetitionCategory =>
        value !== null
    )
);

function isCompetitionCategory(
  value: string
): value is CompetitionCategory {
  return validCompetitionCategories.has(
    value as CompetitionCategory
  );
}

export default async function Competitions({
  params,
  searchParams,
}: Props) {
  const { locale } = await params;
  const resolvedSearchParams = await searchParams;
  const t = getMessages(locale);

  const rawCategory = resolvedSearchParams.category;

  const requestedCategory =
    Array.isArray(rawCategory)
      ? rawCategory[0]
      : rawCategory;

  const selectedCategory =
    requestedCategory &&
    isCompetitionCategory(requestedCategory)
      ? requestedCategory
      : null;

  const requestHeaders = await headers();

  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";

  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.includes("localhost") ? "http" : "https");

  const apiUrl = new URL(
    `${protocol}://${host}/api/competitions`
  );

  if (selectedCategory) {
    apiUrl.searchParams.set(
      "category",
      selectedCategory
    );
  }

  let competitions: ApiCompetition[] = [];

  try {
    const response = await fetch(
      apiUrl.toString(),
      {
        cache: "no-store",
      }
    );

    if (response.ok) {
      const data =
        (await response.json()) as CompetitionsResponse;

      if (
        data.success &&
        Array.isArray(data.competitions)
      ) {
        competitions = data.competitions;
      }
    }
  } catch (error) {
    console.error(
      "COMPETITIONS_PAGE_FETCH_ERROR",
      error
    );
  }

  return (
    <AWPage className="page arch-page-reveal">
      <AWSection data-aw-page="listing">
        <AWContainer className="container">
          <div className="page-title">
            <div className="badge">
              {t.competitionsPage.eyebrow}
            </div>

            <h1>
              {t.competitionsPage.title}
            </h1>

            <p>
              {t.competitionsPage.description}
            </p>
          </div>

          <nav
            aria-label={t.competitionsPage.title}
            style={{
              display: "flex",
              gap: 8,
              flexWrap: "wrap",
              marginBottom: 30,
            }}
          >
            {competitionCategoryFilters.map(
              (filter) => {
                const label =
                  t.competitionsPage[
                    filter.labelKey
                  ];

                const href =
                  filter.value === null
                    ? `/${locale}/competitions`
                    : `/${locale}/competitions?category=${encodeURIComponent(
                        filter.value
                      )}`;

                const isActive =
                  filter.value === selectedCategory;

                return (
                  <Link
                    key={filter.value ?? "all"}
                    href={href}
                    className="btn"
                    aria-current={
                      isActive
                        ? "page"
                        : undefined
                    }
                  >
                    {label}
                  </Link>
                );
              }
            )}
          </nav>

          {competitions.length === 0 ? (
            <div
              className="card"
              style={{
                padding: 40,
                textAlign: "center",
              }}
            >
              <p className="muted">
                {t.competitionsPage.upcoming}
              </p>
            </div>
          ) : (
            <div className="grid grid-2">
              {competitions.map(
                (
                  competition,
                  competitionIndex
                ) => {
                  const categoryKey =
                    categoryLabels[
                      competition.category
                    ];

                  const statusKey =
                    statusLabels[
                      competition.status
                    ];

                  const category =
                    categoryKey &&
                    categoryKey in
                      t.competitionsPage
                      ? t.competitionsPage[
                          categoryKey
                        ]
                      : competition.category;

                  const status =
                    statusKey &&
                    statusKey in
                      t.competitionsPage
                      ? t.competitionsPage[
                          statusKey
                        ]
                      : competition.status;

                  const description =
                    competition.shortDescription ??
                    competition.description ??
                    "";

                  const location =
                    competition.location ??
                    competition.country ??
                    t.competitionsPage.global;

                  return (
                    <CompetitionCard
                      key={competition.id}
                      locale={locale}
                      id={competition.id}
                      slug={competition.slug}
                      title={competition.title}
                      description={description}
                      category={category}
                      participationType={
                        competition.participationType
                      }
                      access={
                        competition.access
                      }
                      location={location}
                      status={status}
                      isFree={competition.isFree}
                      entryFee={
                        competition.entryFee
                      }
                      currency={
                        competition.currency
                      }
                      featured={
                        competition.featured
                      }
                      viewLabel={
                        t.competitionsPage
                          .viewCompetition
                      }
                      index={competitionIndex}
                    />
                  );
                }
              )}
            </div>
          )}
        </AWContainer>
      </AWSection>
    </AWPage>
  );
}