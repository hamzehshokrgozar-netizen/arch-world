import { prisma } from "@/lib/prisma";
import {
  competitionToOpportunity,
} from "./competition-adapter";
import {
  isDiscoverableOpportunity,
  validateOpportunity,
} from "./validation";
import type { OpportunityRecord } from "./contracts";

const PUBLIC_STATUSES = [
  "PUBLISHED",
  "REGISTRATION_OPEN",
  "SUBMISSION_OPEN",
  "SUBMISSION_CLOSED",
  "JUDGING",
  "RESULTS_PUBLISHED",
] as const;

const competitionSelect = {
  id: true,
  title: true,
  slug: true,
  shortDescription: true,
  description: true,
  coverImageUrl: true,
  category: true,
  participationType: true,
  access: true,
  status: true,
  location: true,
  country: true,
  isFree: true,
  entryFee: true,
  currency: true,
  featured: true,
  publishedAt: true,
  createdAt: true,
  updatedAt: true,
  organization: {
    select: {
      id: true,
      name: true,
    },
  },
  timelines: {
    select: {
      startsAt: true,
      endsAt: true,
    },
    orderBy: {
      sortOrder: "asc" as const,
    },
  },
} as const;

export interface PublicCompetitionOpportunity {
  opportunity: OpportunityRecord;
  slug: string;
  organizationName: string;
  category: string;
  competitionStatus: string;
  locationLabel: string;
  participationType: string;
  isFree: boolean;
  entryFee: string | null;
  currency: string;
  featured: boolean;
  coverImageUrl?: string;
}

function projectCompetition(
  competition: {
    id: string;
    title: string;
    slug: string;
    shortDescription: string | null;
    description: string | null;
    coverImageUrl: string | null;
    category: string;
    participationType: string;
    access: string;
    status: string;
    location: string | null;
    country: string | null;
    isFree: boolean;
    entryFee: { toString(): string } | null;
    currency: string;
    featured: boolean;
    publishedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
    organization: { id: string; name: string };
    timelines: { startsAt: Date | null; endsAt: Date | null }[];
  },
  locale: string,
): PublicCompetitionOpportunity | null {
  const opportunity = competitionToOpportunity(competition, locale);

  if (
    !opportunity ||
    !validateOpportunity(opportunity).valid ||
    !isDiscoverableOpportunity(opportunity)
  ) {
    return null;
  }

  return {
    opportunity,
    slug: competition.slug,
    organizationName: competition.organization.name,
    category: competition.category,
    competitionStatus: competition.status,
    locationLabel: [competition.location, competition.country]
      .filter(Boolean)
      .join(" · "),
    participationType: competition.participationType,
    isFree: competition.isFree,
    entryFee: competition.entryFee?.toString() ?? null,
    currency: competition.currency,
    featured: competition.featured,
    ...(competition.coverImageUrl
      ? { coverImageUrl: competition.coverImageUrl }
      : {}),
  };
}

export async function getPublicCompetitionOpportunities(
  locale: string,
  limit = 50,
): Promise<PublicCompetitionOpportunity[]> {
  const safeLimit = Math.min(Math.max(Math.floor(limit) || 50, 1), 100);

  const competitions = await prisma.competition.findMany({
    where: {
      access: "OPEN",
      status: { in: [...PUBLIC_STATUSES] },
    },
    select: competitionSelect,
    orderBy: [
      { featured: "desc" },
      { publishedAt: "desc" },
      { createdAt: "desc" },
    ],
    take: safeLimit,
  });

  return competitions
    .map((item) => projectCompetition(item, locale))
    .filter(
      (item): item is PublicCompetitionOpportunity => item !== null,
    );
}

export async function getPublicCompetitionOpportunityBySlug(
  slug: string,
  locale: string,
): Promise<PublicCompetitionOpportunity | null> {
  const competition = await prisma.competition.findFirst({
    where: {
      slug,
      access: "OPEN",
      status: { in: [...PUBLIC_STATUSES] },
    },
    select: competitionSelect,
  });

  if (!competition) {
    return null;
  }

  return projectCompetition(competition, locale);
}