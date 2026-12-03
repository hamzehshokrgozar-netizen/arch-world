export * from "./contracts";
export * from "./modules";
export * from "./capabilities";

import type { RegistryValidationResult } from "./contracts";
import { DOMAIN_MODULES } from "./modules";
import { CAPABILITIES } from "./capabilities";

export function validateRegistries(): RegistryValidationResult {
  const errors: string[] = [];

  const moduleIds = new Set<string>();
  const capabilityIds = new Set<string>();

  for (const moduleDefinition of DOMAIN_MODULES) {
    if (moduleIds.has(moduleDefinition.id)) {
      errors.push(`Duplicate module ID: ${moduleDefinition.id}`);
    }

    moduleIds.add(moduleDefinition.id);

    if (!moduleDefinition.version || !moduleDefinition.contractVersion) {
      errors.push(`Missing version metadata: ${moduleDefinition.id}`);
    }
  }

  for (const capability of CAPABILITIES) {
    if (capabilityIds.has(capability.id)) {
      errors.push(`Duplicate capability ID: ${capability.id}`);
    }

    capabilityIds.add(capability.id);

    if (!moduleIds.has(capability.moduleId)) {
      errors.push(
        `Capability references unknown module: ${capability.id}`,
      );
    }

    if (!capability.version || !capability.contractVersion) {
      errors.push(`Missing capability version metadata: ${capability.id}`);
    }
  }

  for (const moduleDefinition of DOMAIN_MODULES) {
    for (const capabilityId of moduleDefinition.capabilityIds) {
      const capability = CAPABILITIES.find(
        (item) => item.id === capabilityId,
      );

      if (!capability) {
        errors.push(
          `Module references missing capability: ${moduleDefinition.id} -> ${capabilityId}`,
        );
        continue;
      }

      if (capability.moduleId !== moduleDefinition.id) {
        errors.push(
          `Capability owner mismatch: ${capabilityId}`,
        );
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors: Object.freeze(errors),
  };
}