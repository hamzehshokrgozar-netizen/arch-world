export type ServerEnvironment = {
  nodeEnv: "development" | "test" | "production";
  databaseUrl?: string;
};

export type EnvironmentValidationOptions = {
  requireDatabase?: boolean;
};

function normalizeNodeEnv(
  value: string | undefined,
): ServerEnvironment["nodeEnv"] {
  if (value === "production" || value === "test") {
    return value;
  }

  return "development";
}

/**
 * Reads server environment lazily.
 * Importing this module does not require DATABASE_URL.
 */
export function getServerEnv(
  options: EnvironmentValidationOptions = {},
): ServerEnvironment {
  const databaseUrl = process.env.DATABASE_URL?.trim() || undefined;

  if (options.requireDatabase && !databaseUrl) {
    throw new Error(
      "DATABASE_URL is required for this operation. Configure it in the server environment.",
    );
  }

  if (databaseUrl) {
    let parsed: URL;

    try {
      parsed = new URL(databaseUrl);
    } catch {
      throw new Error("DATABASE_URL must be a valid PostgreSQL connection URL.");
    }

    if (
      parsed.protocol !== "postgres:" &&
      parsed.protocol !== "postgresql:"
    ) {
      throw new Error(
        "DATABASE_URL must use the postgres:// or postgresql:// protocol.",
      );
    }
  }

  return {
    nodeEnv: normalizeNodeEnv(process.env.NODE_ENV),
    databaseUrl,
  };
}

/**
 * Use at the database service boundary, not during module import.
 */
export function requireDatabaseUrl(): string {
  const env = getServerEnv({ requireDatabase: true });

  if (!env.databaseUrl) {
    throw new Error("DATABASE_URL is not configured.");
  }

  return env.databaseUrl;
}
