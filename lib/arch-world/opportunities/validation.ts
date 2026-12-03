import type {
  OpportunityRecord,
  OpportunitySource,
} from "./contracts";

import { OPPORTUNITY_CONTRACT_VERSION } from "./contracts";
import { getModuleById } from "../registry";

export interface OpportunityValidationResult {
  valid: boolean;
  errors: readonly string[];
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidDate(value: unknown): boolean {
  if (!isNonEmptyString(value)) {
    return false;
  }

  return !Number.isNaN(Date.parse(value));
}

function isValidHttpUrl(value: unknown): boolean {
  if (!isNonEmptyString(value)) {
    return false;
  }

  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function validateSource(
  source: OpportunitySource,
  errors: string[],
): void {
  if (source.kind === "INTERNAL") {
    if (!isNonEmptyString(source.entityType)) {
      errors.push("Internal source requires entityType.");
    }

    if (!isNonEmptyString(source.entityId)) {
      errors.push("Internal source requires entityId.");
    }

    return;
  }

  if (source.kind === "EXTERNAL") {
    if (!isNonEmptyString(source.provider)) {
      errors.push("External source requires provider.");
    }

    if (!isValidHttpUrl(source.sourceUrl)) {
      errors.push("External source requires a valid HTTP(S) sourceUrl.");
    }

    return;
  }

  if (source.kind === "CURATED") {
    if (!isNonEmptyString(source.curatorId)) {
      errors.push("Curated source requires curatorId.");
    }

    if (
      source.sourceUrl !== undefined &&
      !isValidHttpUrl(source.sourceUrl)
    ) {
      errors.push("Curated sourceUrl must be a valid HTTP(S) URL.");
    }

    return;
  }

  errors.push("Unsupported opportunity source kind.");
}

export function validateOpportunity(
  value: unknown,
): OpportunityValidationResult {
  const errors: string[] = [];

  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return {
      valid: false,
      errors: ["Opportunity must be an object."],
    };
  }

  const item = value as Record<string, unknown>;

  if (!isNonEmptyString(item.id)) {
    errors.push("Opportunity ID is required.");
  }

  if (item.contractVersion !== OPPORTUNITY_CONTRACT_VERSION) {
    errors.push("Unsupported opportunity contract version.");
  }

  if (!isNonEmptyString(item.kind)) {
    errors.push("Opportunity kind is required.");
  } else if (!/^[A-Z][A-Z0-9_]*$/.test(item.kind)) {
    errors.push("Opportunity kind must use uppercase identifier format.");
  }

  if (!isNonEmptyString(item.title)) {
    errors.push("Opportunity title is required.");
  }

  if (!isNonEmptyString(item.summary)) {
    errors.push("Opportunity summary is required.");
  }

  if (!isNonEmptyString(item.moduleId)) {
    errors.push("Opportunity moduleId is required.");
  } else if (!getModuleById(item.moduleId)) {
    errors.push(`Unknown opportunity module: ${item.moduleId}`);
  }

  if (!isNonEmptyString(item.locale)) {
    errors.push("Opportunity locale is required.");
  }

  if (
    item.status !== "DRAFT" &&
    item.status !== "PUBLISHED" &&
    item.status !== "CLOSED" &&
    item.status !== "ARCHIVED"
  ) {
    errors.push("Invalid opportunity status.");
  }

  if (
    item.visibility !== "PUBLIC" &&
    item.visibility !== "UNLISTED" &&
    item.visibility !== "PRIVATE"
  ) {
    errors.push("Invalid opportunity visibility.");
  }

  if (
    typeof item.owner !== "object" ||
    item.owner === null ||
    Array.isArray(item.owner)
  ) {
    errors.push("Opportunity owner is required.");
  } else {
    const owner = item.owner as Record<string, unknown>;

    if (
      owner.type !== "PERSON" &&
      owner.type !== "ORGANIZATION" &&
      owner.type !== "PLATFORM"
    ) {
      errors.push("Invalid opportunity owner type.");
    }

    if (!isNonEmptyString(owner.id)) {
      errors.push("Opportunity owner ID is required.");
    }
  }

  if (
    typeof item.source !== "object" ||
    item.source === null ||
    Array.isArray(item.source)
  ) {
    errors.push("Opportunity source is required.");
  } else {
    validateSource(
      item.source as OpportunitySource,
      errors,
    );
  }

  if (!Array.isArray(item.tags)) {
    errors.push("Opportunity tags must be an array.");
  } else if (!item.tags.every(isNonEmptyString)) {
    errors.push("Every opportunity tag must be a non-empty string.");
  }

  if (!isValidDate(item.createdAt)) {
    errors.push("createdAt must be a valid date.");
  }

  if (!isValidDate(item.updatedAt)) {
    errors.push("updatedAt must be a valid date.");
  }

  if (
    item.publishedAt !== undefined &&
    !isValidDate(item.publishedAt)
  ) {
    errors.push("publishedAt must be a valid date.");
  }

  if (
    item.timeWindow !== undefined &&
    (
      typeof item.timeWindow !== "object" ||
      item.timeWindow === null ||
      Array.isArray(item.timeWindow)
    )
  ) {
    errors.push("timeWindow must be an object.");
  } else if (item.timeWindow !== undefined) {
    const window = item.timeWindow as Record<string, unknown>;

    if (
      window.startsAt !== undefined &&
      !isValidDate(window.startsAt)
    ) {
      errors.push("timeWindow.startsAt must be a valid date.");
    }

    if (
      window.endsAt !== undefined &&
      !isValidDate(window.endsAt)
    ) {
      errors.push("timeWindow.endsAt must be a valid date.");
    }

    if (
      isValidDate(window.startsAt) &&
      isValidDate(window.endsAt) &&
      Date.parse(window.endsAt as string) <
        Date.parse(window.startsAt as string)
    ) {
      errors.push("timeWindow.endsAt cannot precede startsAt.");
    }
  }

  return {
    valid: errors.length === 0,
    errors: Object.freeze(errors),
  };
}

export function isDiscoverableOpportunity(
  opportunity: OpportunityRecord,
): boolean {
  return (
    opportunity.status === "PUBLISHED" &&
    opportunity.visibility === "PUBLIC"
  );
}