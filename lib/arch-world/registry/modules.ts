import type { ModuleDefinition } from "./contracts";
import { REGISTRY_CONTRACT_VERSION } from "./contracts";

const definitions: ModuleDefinition[] = [
  {
    id: "architecture-interior-design",
    version: "1.0.0",
    contractVersion: REGISTRY_CONTRACT_VERSION,
    name: "Architecture & Interior Design",
    description: "Architecture, interior design and built environment.",
    domain: "architecture",
    lifecycle: "registered",
    enabledByDefault: false,
    axes: ["CREATE", "DISCOVER", "CONNECT"],
    routePrefixes: [],
    capabilityIds: [
      "architecture-interior-design.create",
      "architecture-interior-design.discover",
      "architecture-interior-design.connect",
    ],
    dependencies: [],
    requiredPermissions: [],
  },
  {
    id: "urbanism-regional-development",
    version: "1.0.0",
    contractVersion: REGISTRY_CONTRACT_VERSION,
    name: "Urbanism & Regional Development",
    description: "Urban planning, cities and regional development.",
    domain: "urbanism",
    lifecycle: "registered",
    enabledByDefault: false,
    axes: ["CREATE", "DISCOVER", "CONNECT"],
    routePrefixes: [],
    capabilityIds: [
      "urbanism-regional-development.create",
      "urbanism-regional-development.discover",
      "urbanism-regional-development.connect",
    ],
    dependencies: [],
    requiredPermissions: [],
  },
  {
    id: "fine-arts-painting",
    version: "1.0.0",
    contractVersion: REGISTRY_CONTRACT_VERSION,
    name: "Fine Arts & Painting",
    description: "Fine arts, painting and visual artistic practice.",
    domain: "fine-arts",
    lifecycle: "registered",
    enabledByDefault: false,
    axes: ["CREATE", "DISCOVER", "CONNECT"],
    routePrefixes: [],
    capabilityIds: [
      "fine-arts-painting.create",
      "fine-arts-painting.discover",
      "fine-arts-painting.connect",
    ],
    dependencies: [],
    requiredPermissions: [],
  },
  {
    id: "public-art-culture",
    version: "1.0.0",
    contractVersion: REGISTRY_CONTRACT_VERSION,
    name: "Public Art & Culture",
    description: "Public art, cultural projects and cultural spaces.",
    domain: "public-art",
    lifecycle: "registered",
    enabledByDefault: false,
    axes: ["CREATE", "DISCOVER", "CONNECT"],
    routePrefixes: [],
    capabilityIds: [
      "public-art-culture.create",
      "public-art-culture.discover",
      "public-art-culture.connect",
    ],
    dependencies: [],
    requiredPermissions: [],
  },
  {
    id: "design-creative-industries",
    version: "1.0.0",
    contractVersion: REGISTRY_CONTRACT_VERSION,
    name: "Design & Creative Industries",
    description: "Product, graphic and interdisciplinary creative design.",
    domain: "design",
    lifecycle: "registered",
    enabledByDefault: false,
    axes: ["CREATE", "DISCOVER", "CONNECT"],
    routePrefixes: [],
    capabilityIds: [
      "design-creative-industries.create",
      "design-creative-industries.discover",
      "design-creative-industries.connect",
    ],
    dependencies: [],
    requiredPermissions: [],
  },
  {
    id: "photography-film-media",
    version: "1.0.0",
    contractVersion: REGISTRY_CONTRACT_VERSION,
    name: "Photography, Film & Media",
    description: "Photography, film, audiovisual and digital media.",
    domain: "media",
    lifecycle: "registered",
    enabledByDefault: false,
    axes: ["CREATE", "DISCOVER", "CONNECT"],
    routePrefixes: [],
    capabilityIds: [
      "photography-film-media.create",
      "photography-film-media.discover",
      "photography-film-media.connect",
    ],
    dependencies: [],
    requiredPermissions: [],
  },
  {
    id: "landscape-environment",
    version: "1.0.0",
    contractVersion: REGISTRY_CONTRACT_VERSION,
    name: "Landscape & Environment",
    description: "Landscape architecture, ecology and environment.",
    domain: "landscape",
    lifecycle: "registered",
    enabledByDefault: false,
    axes: ["CREATE", "DISCOVER", "CONNECT"],
    routePrefixes: [],
    capabilityIds: [
      "landscape-environment.create",
      "landscape-environment.discover",
      "landscape-environment.connect",
    ],
    dependencies: [],
    requiredPermissions: [],
  },
  {
    id: "education-research",
    version: "1.0.0",
    contractVersion: REGISTRY_CONTRACT_VERSION,
    name: "Education & Research",
    description: "Education, academic research and knowledge exchange.",
    domain: "education",
    lifecycle: "registered",
    enabledByDefault: false,
    axes: ["CREATE", "DISCOVER", "CONNECT"],
    routePrefixes: [],
    capabilityIds: [
      "education-research.create",
      "education-research.discover",
      "education-research.connect",
    ],
    dependencies: [],
    requiredPermissions: [],
  },
  {
    id: "events-festivals",
    version: "1.0.0",
    contractVersion: REGISTRY_CONTRACT_VERSION,
    name: "Events & Festivals",
    description: "Events, festivals, competitions and public programs.",
    domain: "events",
    lifecycle: "registered",
    enabledByDefault: false,
    axes: ["CREATE", "DISCOVER", "CONNECT"],
    routePrefixes: [],
    capabilityIds: [
      "events-festivals.create",
      "events-festivals.discover",
      "events-festivals.connect",
    ],
    dependencies: [],
    requiredPermissions: [],
  },
  {
    id: "community-social-innovation",
    version: "1.0.0",
    contractVersion: REGISTRY_CONTRACT_VERSION,
    name: "Community & Social Innovation",
    description: "Community initiatives and social innovation.",
    domain: "community",
    lifecycle: "registered",
    enabledByDefault: false,
    axes: ["CREATE", "DISCOVER", "CONNECT"],
    routePrefixes: [],
    capabilityIds: [
      "community-social-innovation.create",
      "community-social-innovation.discover",
      "community-social-innovation.connect",
    ],
    dependencies: [],
    requiredPermissions: [],
  },
  {
    id: "technology-digital-creativity",
    version: "1.0.0",
    contractVersion: REGISTRY_CONTRACT_VERSION,
    name: "Technology & Digital Creativity",
    description: "Technology, digital creativity and emerging practices.",
    domain: "technology",
    lifecycle: "registered",
    enabledByDefault: false,
    axes: ["CREATE", "DISCOVER", "CONNECT"],
    routePrefixes: [],
    capabilityIds: [
      "technology-digital-creativity.create",
      "technology-digital-creativity.discover",
      "technology-digital-creativity.connect",
    ],
    dependencies: [],
    requiredPermissions: [],
  },
  {
    id: "business-professional-opportunities",
    version: "1.0.0",
    contractVersion: REGISTRY_CONTRACT_VERSION,
    name: "Business & Professional Opportunities",
    description: "Professional services, business and career opportunities.",
    domain: "business",
    lifecycle: "registered",
    enabledByDefault: false,
    axes: ["CREATE", "DISCOVER", "CONNECT"],
    routePrefixes: [],
    capabilityIds: [
      "business-professional-opportunities.create",
      "business-professional-opportunities.discover",
      "business-professional-opportunities.connect",
    ],
    dependencies: [],
    requiredPermissions: [],
  },
];

export const DOMAIN_MODULES: readonly ModuleDefinition[] =
  Object.freeze(definitions);

export function listModules(): readonly ModuleDefinition[] {
  return DOMAIN_MODULES;
}

export function getModuleById(
  moduleId: string,
): ModuleDefinition | undefined {
  return DOMAIN_MODULES.find((item) => item.id === moduleId);
}

export function isModuleEnabled(
  moduleId: string,
  overrides: Readonly<Record<string, boolean>> = {},
): boolean {
  const moduleDefinition = getModuleById(moduleId);

  if (!moduleDefinition) {
    return false;
  }

  return overrides[moduleId] ?? moduleDefinition.enabledByDefault;
}