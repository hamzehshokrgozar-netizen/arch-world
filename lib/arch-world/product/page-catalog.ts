export type ProductAxisId = "create" | "discover" | "connect";

export type ProductPageDefinition = {
  id: string;
  axis: ProductAxisId;
  title: string;
  description: string;
  route: string;
  workflows: readonly string[];
  operations: readonly string[];
};

export type ProductDomainDefinition = {
  id: string;
  title: string;
  description: string;
  route: string;
  capabilities: readonly string[];
  createWorkflows: readonly string[];
  discoverResources: readonly string[];
  connectWorkflows: readonly string[];
};

export const PRODUCT_AXES = [
  {
    id: "create",
    title: "Create",
    description: "Create, manage and publish professional and creative work.",
    route: "/create",
    pages: [
      {
        id: "project",
        title: "Projects",
        route: "/create/project",
        workflows: ["draft", "project-details", "media-upload", "team-assignment", "preview", "publish"],
        operations: ["create", "edit", "save-draft", "publish", "archive"]
      },
      {
        id: "opportunity",
        title: "Opportunities",
        route: "/create/opportunity",
        workflows: ["opportunity-details", "category-selection", "eligibility", "deadline", "review", "publish"],
        operations: ["create", "edit", "save-draft", "publish", "close"]
      },
      {
        id: "event",
        title: "Events",
        route: "/create/event",
        workflows: ["event-details", "schedule", "venue", "registration", "speakers", "publish"],
        operations: ["create", "edit", "manage-registration", "cancel", "publish"]
      },
      {
        id: "open-call",
        title: "Open Calls",
        route: "/create/open-call",
        workflows: ["call-details", "requirements", "submission-rules", "jury", "deadline", "publish"],
        operations: ["create", "edit", "publish", "manage-submissions", "close"]
      },
      {
        id: "portfolio",
        title: "Portfolio",
        route: "/create/portfolio",
        workflows: ["profile", "projects", "media", "skills", "visibility", "publish"],
        operations: ["create", "edit", "reorder", "share", "publish"]
      },
      {
        id: "research",
        title: "Research",
        route: "/create/research",
        workflows: ["research-details", "authors", "references", "attachments", "review", "publish"],
        operations: ["create", "edit", "submit", "publish", "archive"]
      },
      {
        id: "artwork",
        title: "Artwork",
        route: "/create/artwork",
        workflows: ["artwork-details", "artist", "media", "medium", "dimensions", "publish"],
        operations: ["create", "edit", "submit", "publish", "archive"]
      },
      {
        id: "collaboration",
        title: "Collaboration",
        route: "/create/collaboration",
        workflows: ["collaboration-goal", "roles", "required-skills", "team", "timeline", "publish"],
        operations: ["create", "edit", "invite", "publish", "close"]
      }
    ]
  },
  {
    id: "discover",
    title: "Discover",
    description: "Find projects, people, organizations, events and opportunities.",
    route: "/discover",
    pages: [
      {
        id: "projects",
        title: "Projects",
        route: "/discover/projects",
        workflows: ["search", "filter", "sort", "view-details", "save", "share"],
        operations: ["search", "filter", "save", "compare", "share"]
      },
      {
        id: "competitions",
        title: "Competitions",
        route: "/discover/competitions",
        workflows: ["browse", "eligibility-check", "deadline-review", "view-details", "register"],
        operations: ["search", "filter", "save", "register", "share"]
      },
      {
        id: "opportunities",
        title: "Opportunities",
        route: "/discover/opportunities",
        workflows: ["search", "category-filter", "deadline-filter", "eligibility-check", "view-details"],
        operations: ["search", "filter", "save", "apply", "share"]
      },
      {
        id: "events",
        title: "Events",
        route: "/discover/events",
        workflows: ["browse", "calendar-view", "location-filter", "event-details", "registration"],
        operations: ["search", "filter", "save", "register", "add-to-calendar"]
      },
      {
        id: "people",
        title: "People",
        route: "/discover/people",
        workflows: ["search", "professional-filter", "profile-review", "follow", "connect"],
        operations: ["search", "filter", "follow", "connect", "share"]
      },
      {
        id: "organizations",
        title: "Organizations",
        route: "/discover/organizations",
        workflows: ["search", "type-filter", "location-filter", "profile-review", "follow"],
        operations: ["search", "filter", "follow", "contact", "share"]
      },
      {
        id: "research",
        title: "Research",
        route: "/discover/research",
        workflows: ["search", "topic-filter", "author-filter", "publication-details", "references"],
        operations: ["search", "filter", "save", "cite", "share"]
      },
      {
        id: "artworks",
        title: "Artworks",
        route: "/discover/artworks",
        workflows: ["gallery", "artist-filter", "medium-filter", "artwork-details", "collection"],
        operations: ["search", "filter", "save", "collect", "share"]
      },
      {
        id: "jobs-grants",
        title: "Jobs & Grants",
        route: "/discover/jobs-grants",
        workflows: ["search", "type-filter", "location-filter", "eligibility", "application-details"],
        operations: ["search", "filter", "save", "apply", "share"]
      },
      {
        id: "land-intelligence",
        title: "Land Intelligence",
        route: "/land-intelligence",
        workflows: ["coordinate-entry", "map-preview", "context-analysis", "report-generation"],
        operations: ["geocode", "analyze-context", "export-report"]
      },
      {
        id: "services",
        title: "Platform Services",
        route: "/services",
        workflows: ["service-discovery", "service-overview", "service-launch"],
        operations: ["discover", "open", "launch"]
      },
      {
        id: "rahyar",
        title: "RAHYAR — Urban Intelligence",
        route: "/services/rahyar",
        workflows: ["urban-dashboard", "mobility-overview", "parking-management", "urban-analysis"],
        operations: ["view", "launch", "analyze"]
      },      {
        id: "places",
        title: "Places & Regions",
        route: "/discover/places",
        workflows: ["map", "region-filter", "place-details", "related-projects", "local-people"],
        operations: ["search", "filter", "save", "view-map", "share"]
      }
    ]
  },
  {
    id: "connect",
    title: "Connect",
    description: "Build professional relationships, teams and communities.",
    route: "/connect",
    pages: [
      {
        id: "network",
        title: "Professional Network",
        route: "/connect/network",
        workflows: ["discover-contacts", "profile-review", "connection-request", "manage-connections"],
        operations: ["connect", "accept", "decline", "remove", "block"]
      },
      {
        id: "messages",
        title: "Messages",
        route: "/connect/messages",
        workflows: ["conversation-list", "message-composition", "attachments", "conversation-management"],
        operations: ["send", "reply", "archive", "delete", "report"]
      },
      {
        id: "collaborations",
        title: "Collaborations",
        route: "/connect/collaborations",
        workflows: ["requests", "review", "team-formation", "role-assignment", "progress"],
        operations: ["request", "accept", "decline", "invite", "leave"]
      },
      {
        id: "teams",
        title: "Teams",
        route: "/connect/teams",
        workflows: ["team-creation", "member-invitation", "role-management", "workspace"],
        operations: ["create", "invite", "assign-role", "remove-member", "archive"]
      },
      {
        id: "communities",
        title: "Communities",
        route: "/connect/communities",
        workflows: ["community-discovery", "membership", "discussion", "moderation"],
        operations: ["join", "leave", "post", "comment", "moderate"]
      },
      {
        id: "following",
        title: "Following",
        route: "/connect/following",
        workflows: ["following-list", "activity-feed", "topic-management"],
        operations: ["follow", "unfollow", "mute", "manage-topics"]
      }
    ]
  }
] as const;

export const PRODUCT_DOMAINS = [
  {
    id: "architecture-interior",
    title: "Architecture & Interior Design",
    description: "Architecture, buildings, interiors, studios and design practice.",
    route: "/domains/architecture-interior",
    capabilities: ["architecture-projects", "interior-design", "building-types", "architectural-studios"],
    createWorkflows: ["publish-project", "publish-portfolio", "create-open-call", "publish-research"],
    discoverResources: ["projects", "competitions", "professionals", "studios", "research", "opportunities"],
    connectWorkflows: ["find-architects", "studio-collaboration", "team-formation"]
  },
  {
    id: "urbanism-regional-development",
    title: "Urbanism & Regional Development",
    description: "Cities, public spaces, planning and regional development.",
    route: "/domains/urbanism-regional-development",
    capabilities: ["urban-planning", "public-space", "regional-development", "urban-research"],
    createWorkflows: ["publish-urban-project", "publish-research", "create-collaboration"],
    discoverResources: ["urban-projects", "regions", "public-calls", "research", "experts"],
    connectWorkflows: ["planning-teams", "regional-partnerships", "community-engagement"]
  },
  {
    id: "fine-arts",
    title: "Fine Arts & Painting",
    description: "Fine arts, painting, sculpture and artistic practice.",
    route: "/domains/fine-arts",
    capabilities: ["painting", "sculpture", "visual-art", "artist-portfolios"],
    createWorkflows: ["publish-artwork", "create-portfolio", "submit-exhibition"],
    discoverResources: ["artworks", "artists", "exhibitions", "open-calls"],
    connectWorkflows: ["artist-network", "gallery-collaboration", "curator-connections"]
  },
  {
    id: "public-art-culture",
    title: "Public Art & Culture",
    description: "Public art, cultural projects, heritage and cultural programming.",
    route: "/domains/public-art-culture",
    capabilities: ["public-art", "cultural-programs", "heritage", "cultural-projects"],
    createWorkflows: ["publish-cultural-project", "create-event", "create-open-call"],
    discoverResources: ["cultural-projects", "events", "places", "artists"],
    connectWorkflows: ["cultural-partnerships", "institutional-network", "community-teams"]
  },
  {
    id: "design-creative-industries",
    title: "Design & Creative Industries",
    description: "Product, graphic, service and multidisciplinary design.",
    route: "/domains/design-creative-industries",
    capabilities: ["product-design", "graphic-design", "service-design", "creative-business"],
    createWorkflows: ["publish-design-project", "publish-portfolio", "create-collaboration"],
    discoverResources: ["design-projects", "studios", "jobs", "grants"],
    connectWorkflows: ["designer-network", "client-connections", "studio-partnerships"]
  },
  {
    id: "photography-film-media",
    title: "Photography, Film & Media",
    description: "Photography, film, documentary, publishing and media production.",
    route: "/domains/photography-film-media",
    capabilities: ["photography", "film", "documentary", "media-production"],
    createWorkflows: ["publish-media-project", "create-portfolio", "publish-artwork"],
    discoverResources: ["photographers", "films", "media-projects", "events"],
    connectWorkflows: ["production-teams", "media-collaboration", "creator-network"]
  },
  {
    id: "landscape-environment",
    title: "Landscape & Environment",
    description: "Landscape architecture, ecology, environment and sustainability.",
    route: "/domains/landscape-environment",
    capabilities: ["landscape-design", "ecology", "sustainability", "environmental-research"],
    createWorkflows: ["publish-landscape-project", "publish-research", "create-open-call"],
    discoverResources: ["landscape-projects", "environmental-research", "regions", "experts"],
    connectWorkflows: ["ecology-teams", "regional-partnerships", "research-collaboration"]
  },
  {
    id: "education-research",
    title: "Education & Research",
    description: "Learning, academic work, research and professional development.",
    route: "/domains/education-research",
    capabilities: ["courses", "academic-research", "workshops", "professional-learning"],
    createWorkflows: ["publish-research", "create-event", "publish-education-opportunity"],
    discoverResources: ["research", "courses", "events", "grants", "educators"],
    connectWorkflows: ["research-teams", "academic-network", "learning-communities"]
  },
  {
    id: "events-festivals",
    title: "Events & Festivals",
    description: "Conferences, festivals, exhibitions, workshops and public programs.",
    route: "/domains/events-festivals",
    capabilities: ["conferences", "festivals", "exhibitions", "workshops"],
    createWorkflows: ["create-event", "manage-registration", "publish-program"],
    discoverResources: ["events", "festivals", "venues", "speakers"],
    connectWorkflows: ["organizer-network", "speaker-invitations", "event-teams"]
  },
  {
    id: "community-social-innovation",
    title: "Community & Social Innovation",
    description: "Community-led initiatives, social innovation and civic participation.",
    route: "/domains/community-social-innovation",
    capabilities: ["community-projects", "social-innovation", "civic-participation", "local-development"],
    createWorkflows: ["publish-community-project", "create-collaboration", "create-community-event"],
    discoverResources: ["community-projects", "initiatives", "regions", "organizations"],
    connectWorkflows: ["community-building", "volunteer-network", "local-partnerships"]
  },
  {
    id: "technology-digital-creativity",
    title: "Technology & Digital Creativity",
    description: "Digital products, creative technology, interaction and emerging media.",
    route: "/domains/technology-digital-creativity",
    capabilities: ["creative-technology", "digital-products", "interaction-design", "emerging-media"],
    createWorkflows: ["publish-digital-project", "publish-portfolio", "create-open-call"],
    discoverResources: ["digital-projects", "technology-opportunities", "experts", "research"],
    connectWorkflows: ["technology-teams", "startup-collaboration", "developer-network"]
  },
  {
    id: "business-professional",
    title: "Business & Professional Opportunities",
    description: "Professional services, jobs, grants, commissions and partnerships.",
    route: "/domains/business-professional",
    capabilities: ["jobs", "grants", "commissions", "professional-services", "business-partnerships"],
    createWorkflows: ["publish-job", "publish-grant", "create-commission", "publish-service"],
    discoverResources: ["jobs", "grants", "commissions", "organizations", "professionals"],
    connectWorkflows: ["client-connections", "business-partnerships", "professional-referrals"]
  }
] as const satisfies readonly ProductDomainDefinition[];

export const getProductAxis = (id: ProductAxisId) =>
  PRODUCT_AXES.find((axis) => axis.id === id);

export const getProductDomain = (id: string) =>
  PRODUCT_DOMAINS.find((domain) => domain.id === id);

export const getAllProductPages = (): ProductPageDefinition[] =>
  PRODUCT_AXES.flatMap((axis) =>
    axis.pages.map((page) => ({
      ...page,
      axis: axis.id,
      description: `${axis.title}: ${page.title}`
    }))
  );

export const PRODUCT_PAGE_COUNTS = {
  axes: PRODUCT_AXES.length,
  axisPages: PRODUCT_AXES.reduce((total, axis) => total + axis.pages.length, 0),
  domains: PRODUCT_DOMAINS.length
} as const;
