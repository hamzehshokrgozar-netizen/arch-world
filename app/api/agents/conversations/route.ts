import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function getUserId(request: Request) {
  const cookieHeader = request.headers.get("cookie") ?? "";
  const match = cookieHeader.match(/(?:^|;\s*)arch_world_session=([^;]+)/);
  const sessionToken = match?.[1];
  if (!sessionToken) return null;
  const session = await prisma.session.findUnique({
    where: { sessionToken },
    include: { user: true },
  });
  if (!session || session.expires < new Date() || session.user.status !== "ACTIVE") return null;
  return session.user.id;
}

export async function GET(request: Request) {
  try {
    const userId = await getUserId(request);
    if (!userId) return NextResponse.json({ error: "AUTHENTICATION_REQUIRED" }, { status: 401 });
    const url = new URL(request.url);
    const conversationId = url.searchParams.get("conversationId");
    if (conversationId) {
      const conversation = await prisma.agentConversation.findFirst({
        where: { id: conversationId, userId },
        include: { messages: { orderBy: { createdAt: "asc" } } },
      });
      if (!conversation) return NextResponse.json({ error: "CONVERSATION_NOT_FOUND" }, { status: 404 });
      return NextResponse.json({ conversation }, { headers: { "Cache-Control": "no-store" } });
    }
    const agentId = url.searchParams.get("agentId");
    const conversations = await prisma.agentConversation.findMany({
      where: { userId, ...(agentId ? { agentId } : {}) },
      orderBy: { updatedAt: "desc" },
      take: 50,
      select: { id: true, agentId: true, title: true, createdAt: true, updatedAt: true },
    });
    return NextResponse.json({ conversations }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("ARCH_WORLD_CONVERSATIONS_GET_ERROR", error);
    return NextResponse.json({ error: "CONVERSATIONS_LOAD_FAILED" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const userId = await getUserId(request);
    if (!userId) return NextResponse.json({ error: "AUTHENTICATION_REQUIRED" }, { status: 401 });
    const body = await request.json();
    const agentId = typeof body.agentId === "string" ? body.agentId : "";
    const allowed = ["land-intelligence", "architecture-urban-design", "competition-operations", "research-strategy"];
    if (!allowed.includes(agentId)) return NextResponse.json({ error: "UNKNOWN_AGENT" }, { status: 400 });
    const conversation = await prisma.agentConversation.create({
      data: { userId, agentId, title: "New conversation" },
      select: { id: true, agentId: true, title: true, createdAt: true, updatedAt: true },
    });
    return NextResponse.json({ conversation }, { status: 201 });
  } catch (error) {
    console.error("ARCH_WORLD_CONVERSATIONS_POST_ERROR", error);
    return NextResponse.json({ error: "CONVERSATION_CREATE_FAILED" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const userId = await getUserId(request);
    if (!userId) return NextResponse.json({ error: "AUTHENTICATION_REQUIRED" }, { status: 401 });
    const body = await request.json();
    const conversationId = typeof body.conversationId === "string" ? body.conversationId : "";
    if (!conversationId) return NextResponse.json({ error: "CONVERSATION_ID_REQUIRED" }, { status: 400 });
    const result = await prisma.agentConversation.deleteMany({ where: { id: conversationId, userId } });
    if (!result.count) return NextResponse.json({ error: "CONVERSATION_NOT_FOUND" }, { status: 404 });
    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error("ARCH_WORLD_CONVERSATIONS_DELETE_ERROR", error);
    return NextResponse.json({ error: "CONVERSATION_DELETE_FAILED" }, { status: 500 });
  }
}
