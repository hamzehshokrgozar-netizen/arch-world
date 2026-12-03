export const REGISTRY_CONTRACT_VERSION = "1.0.0" as const;

export const EXPERIENCE_AXES = [
  "CREATE",
  "DISCOVER",
  "CONNECT",
] as const;

export type ExperienceAxis = (typeof EXPERIENCE_AXES)[number];

export type ModuleLifecycle =
  | "registered"
  | "planned"
  | "deprecated";

export interface ModuleDefinition {
  id: string;
  version: string;
  contractVersion: string;
  name: string;
  description: string;
  domain: string;
  lifecycle: ModuleLifecycle;
  enabledByDefault: boolean;
  axes: readonly ExperienceAxis[];
  routePrefixes: readonly string[];
  capabilityIds: readonly string[];
  dependencies: readonly string[];
  requiredPermissions: readonly string[];
}

export interface CapabilityDefinition {
  id: string;
  version: string;
  contractVersion: string;
  moduleId: string;
  axis: ExperienceAxis;
  name: string;
  description: string;
  requiredPermission: string;
  enabledByDefault: boolean;
}

export interface RegistryValidationResult {
  valid: boolean;
  errors: readonly string[];
}