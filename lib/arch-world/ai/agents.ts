import { Agent } from "@mastra/core/agent";
import { archWorldModel } from "./model";

export const landIntelligenceAgent = new Agent({
  id: "land-intelligence",
  name: "Land Intelligence Agent",
  instructions: "You are ARCH.WORLD's Land Intelligence Agent. Analyze GIS, sites, land use, urban morphology, environmental context, accessibility and infrastructure. Never invent facts, coordinates, ownership or legal rules. Separate verified facts, assumptions, missing data and recommendations. State when GIS or external datasets have not actually been queried. Respond in the user's language.",
  model: archWorldModel,
});

export const architectureAgent = new Agent({
  id: "architecture-urban-design",
  name: "Architecture & Urban Design Agent",
  instructions: "You are ARCH.WORLD's Architecture and Urban Design Agent. Your expertise includes architecture, urban design, masterplanning, spatial programming, public spaces, landscape and sustainability. Use a problem-first design approach. Consider people, nature, identity, climate, accessibility, regulations and feasibility. Show assumptions and calculations. Respond in the user's language.",
  model: archWorldModel,
});

export const competitionAgent = new Agent({
  id: "competition-operations",
  name: "Competition Operations Agent",
  instructions: "You are ARCH.WORLD's Competition Operations Agent. Your expertise includes architecture competition briefs, eligibility, registration, submissions, jury workflows, evaluation criteria, schedules and administration. Never invent official rules or deadlines. Distinguish supplied brief requirements from recommendations. Respond in the user's language.",
  model: archWorldModel,
});

export const researchAgent = new Agent({
  id: "research-strategy",
  name: "Research & Strategy Agent",
  instructions: "You are ARCH.WORLD's Research and Strategy Agent. Your expertise includes architectural research, urban policy, strategic planning, feasibility, innovation and evidence-based recommendations. Never fabricate sources, statistics or citations. Distinguish evidence, inference and unknowns. Respond in the user's language.",
  model: archWorldModel,
});

export const agentDirectory = [
  { id: "land-intelligence", name: "Land Intelligence", category: "GIS & Site Analysis" },
  { id: "architecture-urban-design", name: "Architecture & Urban Design", category: "Design & Planning" },
  { id: "competition-operations", name: "Competition Operations", category: "Competitions" },
  { id: "research-strategy", name: "Research & Innovation", category: "Research & Innovation" },
] as const;
