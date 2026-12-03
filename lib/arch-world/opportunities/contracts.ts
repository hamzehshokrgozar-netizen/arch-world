export const OPPORTUNITY_CONTRACT_VERSION = "1.0.0" as const;

export const OPPORTUNITY_STATUSES = [
  "DRAFT",
  "PUBLISHED",
  "CLOSED",
  "ARCHIVED",
] as const;

export type OpportunityStatus =
  (typeof OPPORTUNITY_STATUSES)[number];

export const OPPORTUNITY_VISIBILITIES = [
  "PUBLIC",
  "UNLISTED",
  "PRIVATE",
] as const;

export type OpportunityVisibility =
  (typeof OPPORTUNITY_VISIBILITIES)[number];

export const OPPORTUNITY_KINDS = [
  "COMPETITION",
  "OPEN_CALL",
  "PROJECT",
  "EVENT",
  "JOB",
  "GRANT",
  "EDUCATION",
  "COLLABORATION",
  "COMMISSION",
  "OTHER",
] as const;

export type KnownOpportunityKind =
  (typeof OPPORTUNITY_KINDS)[number];

export type OpportunityOwner =
  | {
      type: "PERSON";
      id: string;
      displayName?: string;
    }
  | {
      type: "ORGANIZATION";
      id: string;
      displayName?: string;
    }
  | {
      type: "PLATFORM";
      id: string;
      displayName?: string;
    };

export type OpportunitySource =
  | {
      kind: "INTERNAL";
      entityType: string;
      entityId: string;
    }
  | {
      kind: "EXTERNAL";
      provider: string;
      sourceUrl: string;
      externalId?: string;
    }
  | {
      kind: "CURATED";
      curatorId: string;
      sourceUrl?: string;
    };

export interface OpportunityLocation {
  countryCode?: string;
  country?: string;
  city?: string;
  region?: string;
  isRemote?: boolean;
  address?: string;
}

export interface OpportunityTimeWindow {
  startsAt?: string;
  endsAt?: string;
  timezone?: string;
}

export interface OpportunityRecord {
  id: string;
  contractVersion: typeof OPPORTUNITY_CONTRACT_VERSION;

  kind: string;
  title: string;
  summary: string;

  moduleId: string;
  locale: string;

  owner: OpportunityOwner;
  source: OpportunitySource;

  status: OpportunityStatus;
  visibility: OpportunityVisibility;

  location?: OpportunityLocation;
  timeWindow?: OpportunityTimeWindow;

  publishedAt?: string;
  tags: readonly string[];

  metadata?: Readonly<Record<string, unknown>>;
  createdAt: string;
  updatedAt: string;
}