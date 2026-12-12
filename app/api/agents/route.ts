import { NextResponse } from "next/server";
import { landIntelligenceAgent, architectureAgent, competitionAgent, researchAgent, agentDirectory } from "@/lib/arch-world/ai/agents";
import { prisma } from "@/lib/prisma";
import { archWorldModelConfig } from "@/lib/arch-world/ai/model";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const requestTimes = new Map<string, number[]>();

function isRateLimited(userId: string) {
  const now = Date.now();
  const recent = (requestTimes.get(userId) ?? []).filter((time) => now - time < 60_000);
  if (recent.length >= 12) return true;
  recent.push(now);
  requestTimes.set(userId, recent);
  return false;
}

async function getActiveSession(request: Request) {
  const cookieHeader = request.headers.get("cookie") ?? "";
  const match = cookieHeader.match(/(?:^|;\s*)arch_world_session=([^;]+)/);
  const sessionToken = match?.[1];
  if (!sessionToken) return null;
  const session = await prisma.session.findUnique({
    where: { sessionToken },
    include: { user: true },
  });
  if (!session || session.expires < new Date() || session.user.status !== "ACTIVE") return null;
  return session;
}

const agents = {
  "land-intelligence": landIntelligenceAgent,
  "architecture-urban-design": architectureAgent,
  "competition-operations": competitionAgent,
  "research-strategy": researchAgent,
} as const;

type AgentId = keyof typeof agents;

export async function GET() {
  return NextResponse.json({
    agents: agentDirectory,
    configured: archWorldModelConfig.configured,
    provider: archWorldModelConfig.provider,
    model: archWorldModelConfig.model,
  }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  try {
    if (!archWorldModelConfig.configured) {
      return NextResponse.json({ error: "AI_PROVIDER_NOT_CONFIGURED", message: "The hosted AI provider API key is not configured." }, { status: 503 });
    }
    const session = await getActiveSession(request);
    if (!session) {
      return NextResponse.json({ error: "AUTHENTICATION_REQUIRED" }, { status: 401 });
    }
    if (isRateLimited(session.user.id)) {
      return NextResponse.json({ error: "RATE_LIMIT" }, { status: 429 });
    }
    const body = await request.json();
    const agentId = typeof body.agentId === "string" ? body.agentId : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const requestedConversationId = typeof body.conversationId === "string" ? body.conversationId : "";

    if (!message || message.length > 12000) {
      return NextResponse.json({ error: "INVALID_MESSAGE" }, { status: 400 });
    }
    if (!Object.prototype.hasOwnProperty.call(agents, agentId)) {
      return NextResponse.json({ error: "UNKNOWN_AGENT" }, { status: 404 });
    }

    const validAgentId = agentId as AgentId;
    let conversation = requestedConversationId
      ? await prisma.agentConversation.findFirst({
          where: { id: requestedConversationId, userId: session.user.id, agentId: validAgentId },
        })
      : null;

    if (requestedConversationId && !conversation) {
      return NextResponse.json( { error: "CONVERSATION_NOT_FOUND" }, { status: 404 });
    }

    if (!conversation) {
      conversation = await prisma.agentConversation.create({
        data: {
          userId: session.user.id,
          agentId: validAgentId,
          title: message.slice(0, 80),
        },
      });
    } else if (conversation.title === "New conversation") {
      await prisma.agentConversation.update({
        where: { id: conversation.id },
        data: { title: message.slice(0, 80) },
      });
    }

    const previousMessages = await prisma.agentMessage.findMany({
      where: { conversationId: conversation.id },
      orderBy: { createdAt: "desc" },
      take: 20,
    });
    const history = previousMessages.reverse().map((item) => ({
      role: item.role as "user" | "assistant",
      content: item.content,
    }));
    history.push({ role: "user", content: message });

    await prisma.agentMessage.create({
      data: { conversationId: conversation.id, role: "user", content: message },
    });

    const result = await agents[validAgentId].generate(history as Parameters<typeof agents[typeof validAgentId]['generate']>[0]);
    const answer = result.text || "The agent returned an empty response.";

    await prisma.agentMessage.create({
      data: { conversationId: conversation.id, role: "assistant", content: answer },
    });
    await prisma.agentConversation.update({
      where: { id: conversation.id },
      data: { updatedAt: new Date() },
    });

    return NextResponse.json({
      agentId,
      conversationId: conversation.id,
      response: answer,
      timestamp: new Date().toISOString(),
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("ARCH_WORLD_AGENT_ERROR", error);
    return NextResponse.json({
      error: "AGENT_EXECUTION_FAILED",
      message: "The agent could not complete the request.",
    }, { status: 500 });
  }
}
