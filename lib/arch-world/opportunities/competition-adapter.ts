import type { OpportunityRecord } from "./contracts";

export interface CompetitionAdapterInput {
  id: string;
  title: string;
  slug: string;
  shortDescription?: string | null;
  description?: string | null;
  coverImageUrl?: string | null;

  category: string;
  participationType: string;
  access: string;
  status: string;

  location?: string | null;
  country?: string | null;

  isFree: boolean;
  entryFee?: { toString(): string } | number | string | null;
  currency: string;

  featured: boolean;
  publishedAt?: Date | string | null;
  createdAt: Date | string;
  updatedAt: Date | string;

  organization: {
    id: string;
    name: string;
  };

  timelines?: readonly {
    startsAt?: Date | string | null;
    endsAt?: Date | string | null;
  }[] | null;
}

const PUBLIC_COMPETITION_STATUSES = new Set([
  "PUBLISHED",
  "REGISTRATION_OPEN",
  "SUBMISSION_OPEN",
  "SUBMISSION_CLOSED",
  "JUDGING",
  "RESULTS_PUBLISHED",
]);

function toIso(value: Date | string | null | undefined): string | undefined {
  if (value === null || value === undefined) {
    return undefined;
  }

  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return undefined;
  }

  return date.toISOString();
}

function getTimeWindow(
  timelines: CompetitionAdapterInput["timelines"],
): OpportunityRecord["timeWindow"] {
  if (!timelines || timelines.length === 0) {
    return undefined;
  }

  const starts = timelines
    .map((item) => toIso(item.startsAt))
    .filter((value): value is string => Boolean(value))
    .sort();

  const ends = timelines
    .map((item) => toIso(item.endsAt))
    .filter((value): value is string => Boolean(value))
    .sort();

  const startsAt = starts.length > 0 ? starts[0] : undefined;
  const endsAt = ends.length > 0 ? ends[ends.length - 1] : undefined;

  if (!startsAt && !endsAt) {
    return undefined;
  }

  return {
    ...(startsAt ? { startsAt } : {}),
    ...(endsAt ? { endsAt } : {}),
  };
}

/**
 * Projects a public Competition into the shared Opportunity contract.
 *
 * Competition remains the source of truth for its lifecycle.
 * This adapter never exposes registrations, teams, submissions,
 * jury assignments, evaluations, payments, or certificates.
 */
export function competitionToOpportunity(
  competition: CompetitionAdapterInput,
  locale: string,
): OpportunityRecord | null {
  if (
    !competition.id ||
    !competition.organization ||
    !competition.organization.id ||
    !competition.organization.name
  ) {
    return null;
  }

  // Invitation-only and restricted competitions are never public opportunities.
  if (competition.access !== "OPEN") {
    return null;
  }

  const isPublished = PUBLIC_COMPETITION_STATUSES.has(competition.status);
  const isArchived = competition.status === "ARCHIVED";

  // Draft, pending-review, suspended and unknown states stay out of discovery.
  if (!isPublished && !isArchived) {
    return null;
  }

  const createdAt = toIso(competition.createdAt);
  const updatedAt = toIso(competition.updatedAt);

  if (!createdAt || !updatedAt) {
    return null;
  }

  const shortDescription = competition.shortDescription?.trim();
  const description = competition.description?.trim();
  const summary =
    shortDescription ||
    description ||
    `Competition hosted by ${competition.organization.name}.`;

  const publishedAt = toIso(competition.publishedAt);
  const timeWindow = getTimeWindow(competition.timelines);

  const entryFee =
    competition.entryFee === null || competition.entryFee === undefined
      ? null
      : competition.entryFee.toString();

  return {
    id: `competition:${competition.id}`,
    contractVersion: "1.0.0",
    kind: "COMPETITION",
    title: competition.title,
    summary,
    moduleId: "events-festivals",
    locale,
    owner: {
      type: "ORGANIZATION",
      id: competition.organization.id,
      displayName: competition.organization.name,
    },
    source: {
      kind: "INTERNAL",
      entityType: "COMPETITION",
      entityId: competition.id,
    },
    status: isArchived ? "ARCHIVED" : "PUBLISHED",
    visibility: "PUBLIC",
    ...(competition.country || competition.location
      ? {
          location: {
            ...(competition.country ? { country: competition.country } : {}),
            ...(competition.location ? { address: competition.location } : {}),
          },
        }
      : {}),
    ...(timeWindow ? { timeWindow } : {}),
    ...(publishedAt ? { publishedAt } : {}),
    tags: [competition.category],
    metadata: {
      competitionSlug: competition.slug,
      competitionStatus: competition.status,
      category: competition.category,
      participationType: competition.participationType,
      access: competition.access,
      isFree: competition.isFree,
      entryFee,
      currency: competition.currency,
      featured: competition.featured,
      ...(competition.coverImageUrl
        ? { coverImageUrl: competition.coverImageUrl }
        : {}),
    },
    createdAt,
    updatedAt,
  };
}
