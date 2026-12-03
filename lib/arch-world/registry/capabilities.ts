import type { CapabilityDefinition, ExperienceAxis } from "./contracts";
import { REGISTRY_CONTRACT_VERSION } from "./contracts";
import { DOMAIN_MODULES } from "./modules";

const axisMetadata: Record<
  ExperienceAxis,
  { label: string; description: string }
> = {
  CREATE: {
    label: "Create",
    description: "Create, publish and manage domain-specific work.",
  },
  DISCOVER: {
    label: "Discover",
    description: "Discover relevant work, knowledge and opportunities.",
  },
  CONNECT: {
    label: "Connect",
    description: "Connect people, organizations and communities.",
  },
};

const definitions: CapabilityDefinition[] = DOMAIN_MODULES.flatMap(
  (moduleDefinition) =>
    moduleDefinition.axes.map((axis) => {
      const metadata = axisMetadata[axis];

      return {
        id: `${moduleDefinition.id}.${axis.toLowerCase()}`,
        version: "1.0.0",
        contractVersion: REGISTRY_CONTRACT_VERSION,
        moduleId: moduleDefinition.id,
        axis,
        name: `${metadata.label} — ${moduleDefinition.name}`,
        description: metadata.description,
        requiredPermission: `module.${moduleDefinition.id}.${axis.toLowerCase()}`,
        enabledByDefault: false,
      };
    }),
);

export const CAPABILITIES: readonly CapabilityDefinition[] =
  Object.freeze(definitions);

export function listCapabilities(): readonly CapabilityDefinition[] {
  return CAPABILITIES;
}

export function getCapabilityById(
  capabilityId: string,
): CapabilityDefinition | undefined {
  return CAPABILITIES.find((item) => item.id === capabilityId);
}

export function getCapabilitiesForModule(
  moduleId: string,
): readonly CapabilityDefinition[] {
  return CAPABILITIES.filter((item) => item.moduleId === moduleId);
}

export function getCapabilitiesForAxis(
  axis: ExperienceAxis,
): readonly CapabilityDefinition[] {
  return CAPABILITIES.filter((item) => item.axis === axis);
}