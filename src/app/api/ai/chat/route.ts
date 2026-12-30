import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { analyzeLeadFromConversation, ChatTurn, generateChatCompletion, LeadAnalysis } from "@/lib/ai";

interface MemorySession {
  sessionId: string;
  messages: ChatTurn[];
  leadData: Record<string, unknown>;
  leadScore: string;
  updatedAt: string;
}

declare global {
  // eslint-disable-next-line no-var
  var _twjChatSessions: Map<string, MemorySession> | undefined;
}

function getMemoryStore(): Map<string, MemorySession> {
  if (!global._twjChatSessions) {
    global._twjChatSessions = new Map<string, MemorySession>();
  }
  return global._twjChatSessions;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const sessionId = searchParams.get("sessionId");
  if (!sessionId) {
    return NextResponse.json({ error: "sessionId required" }, { status: 400 });
  }

  try {
    const db = await getDatabase();
    if (db) {
      const session = await db.collection("ai_chat_sessions").findOne({ sessionId });
      if (session) {
        return NextResponse.json({
          messages: session.messages || [],
          leadData: session.leadData || null,
          leadScore: session.leadScore || null,
          createdAt: session.createdAt,
        });
      }
    }
  } catch (err) {
    console.warn("GET /api/ai/chat DB error, falling back to memory:", err);
  }

  const mem = getMemoryStore().get(sessionId);
  return NextResponse.json({
    messages: mem?.messages || [],
    leadData: mem?.leadData || null,
    leadScore: mem?.leadScore || null,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const rawMessage = typeof body?.message === "string" ? body.message.trim() : "";
    if (!rawMessage) {
      return NextResponse.json({ error: "Message cannot be empty" }, { status: 400 });
    }

    const sessionId: string =
      typeof body?.sessionId === "string" && body.sessionId.trim()
        ? body.sessionId.trim()
        : `twj_session_${crypto.randomBytes(8).toString("hex")}`;
    const userDetails = body?.userDetails && typeof body.userDetails === "object" ? body.userDetails : {};

    const now = new Date();
    const db = await getDatabase().catch(() => null);
    const sessionsCol = db ? db.collection("ai_chat_sessions") : null;
    const inquiriesCol = db ? db.collection("inquiries") : null;

    let previousMessages: ChatTurn[] = [];
    let existingLeadData: Record<string, unknown> = {};
    let priorLeadScore: string | null = null;

    if (sessionsCol) {
      const session = await sessionsCol.findOne({ sessionId }).catch(() => null);
      if (session) {
        previousMessages = Array.isArray(session.messages) ? (session.messages as ChatTurn[]) : [];
        existingLeadData = (session.leadData as Record<string, unknown>) || {};
        priorLeadScore = (session.leadScore as string) || null;
      }
    } else {
      const mem = getMemoryStore().get(sessionId);
      if (mem) {
        previousMessages = mem.messages;
        existingLeadData = mem.leadData;
        priorLeadScore = mem.leadScore;
      }
    }

    const userMsgObj: ChatTurn = {
      id: `msg_${Date.now()}_u`,
      role: "user",
      content: rawMessage,
      timestamp: now.toISOString(),
    };

    const updatedMessages = [...previousMessages, userMsgObj];
    const aiResult = await generateChatCompletion(updatedMessages);

    const aiMsgObj: ChatTurn = {
      id: `msg_${Date.now() + 1}_a`,
      role: "assistant",
      content: aiResult.content,
      timestamp: new Date().toISOString(),
      modelUsed: aiResult.modelUsed,
    };

    const finalMessages = [...updatedMessages, aiMsgObj];

    existingLeadData = { ...existingLeadData, ...userDetails };
    let detectedLead: LeadAnalysis | null = null;
    if (finalMessages.length >= 2) {
      detectedLead = await analyzeLeadFromConversation(finalMessages).catch(() => null);
    }

    const mergedLeadData: Record<string, unknown> = {
      ...existingLeadData,
      ...(detectedLead || {}),
    };
    const leadScore = String(mergedLeadData.lead_score || priorLeadScore || "COLD");

    // Persist to memory always & MongoDB if connected
    getMemoryStore().set(sessionId, {
      sessionId,
      messages: finalMessages,
      leadData: mergedLeadData,
      leadScore,
      updatedAt: new Date().toISOString(),
    });

    if (sessionsCol) {
      await sessionsCol
        .updateOne(
          { sessionId },
          {
            $set: {
              sessionId,
              messages: finalMessages,
              leadData: mergedLeadData,
              leadScore,
              updatedAt: new Date(),
            },
            $setOnInsert: {
              createdAt: now,
              source: "TechWithJoshi AI Specialist",
            },
          },
          { upsert: true }
        )
        .catch(() => null);
    }

    const hasContact = Boolean(mergedLeadData.email || mergedLeadData.phone);
    if (inquiriesCol && (hasContact || leadScore === "HOT" || leadScore === "WARM")) {
      await inquiriesCol
        .updateOne(
          { aiSessionId: sessionId },
          {
            $set: {
              name: String(mergedLeadData.name || "Website AI Visitor"),
              email: String(mergedLeadData.email || "Pending Email"),
              phone: String(mergedLeadData.phone || ""),
              company: String(mergedLeadData.company || "N/A"),
              service: String(mergedLeadData.project_type || "Custom Software / AI"),
              budget: String(mergedLeadData.budget || "Discussion"),
              timeline: String(mergedLeadData.timeline || "Standard Sprint"),
              message: String(mergedLeadData.requirement || rawMessage),
              leadScore,
              isAiLead: true,
              aiSessionId: sessionId,
              source: "TechWithJoshi AI Sales Specialist",
              status: "qualified",
              updatedAt: new Date(),
            },
            $setOnInsert: {
              createdAt: new Date(),
              read: false,
            },
          },
          { upsert: true }
        )
        .catch(() => null);
    }

    return NextResponse.json({
      success: true,
      sessionId,
      response: aiResult.content,
      leadData: mergedLeadData,
      leadScore,
    });
  } catch (error) {
    console.error("POST /api/ai/chat error:", error);
    return NextResponse.json(
      {
        error:
          "Our AI specialist is temporarily recalibrating. Please reach out via WhatsApp at +91 7623890736.",
      },
      { status: 500 }
    );
  }
}
