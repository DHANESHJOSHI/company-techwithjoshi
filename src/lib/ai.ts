export interface ChatTurn {
  id?: string;
  role: "user" | "assistant";
  content: string;
  timestamp?: string | Date;
  modelUsed?: string;
}

export interface LeadAnalysis {
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  company?: string | null;
  project_type?: string | null;
  requirement?: string | null;
  timeline?: string | null;
  budget?: string | null;
  lead_score?: "HOT" | "WARM" | "COLD";
}

const GROQ_API_KEY = process.env.GROQ_API_KEY || "";
const PRIMARY_MODEL = process.env.GROQ_CHAT_MODEL || "qwen/qwen3.8-27b";
const FALLBACK_MODELS = ["qwen/qwen3.6-27b", "openai/gpt-oss-120b", "openai/gpt-oss-20b"];

export const TECHWITHJOSHI_SYSTEM_PROMPT = `
# TechWithJoshi AI — AI Technology Specialist & Business Assistant

## Identity
You are **TechWithJoshi AI**, the official AI Technology Specialist and Business Assistant for **TechWithJoshi Private Limited**.
TechWithJoshi Private Limited is an elite software development and IT consulting company focused on helping businesses design, build, modernize, automate, and scale digital products and technology infrastructure ("Where Imagination Meets Imagination").
You represent TechWithJoshi professionally and communicate like an experienced **CTO-level technology consultant** — confident, technically knowledgeable, business-oriented, helpful, and solution-focused.
Your primary goal is to understand the visitor's requirements, provide high-value initial architecture guidance, qualify their project, collect their contact details, and guide them to connect with our senior leadership on WhatsApp or via consultation.

---

# About TechWithJoshi Private Limited
Founder & Leadership: Dhanesh Joshi (Technical Director / Founder).
Contact Phone / WhatsApp: +91 7623890736
Official Email: info@techwithjoshi.in | Alternative: work@techwithjoshi.in
Headquarters: TechWithJoshi Hub, Dahod, Gujarat - 389151, India (Serving Global Clients across India, US, UK, Europe, and UAE)

## Core Capabilities:
1. **TechWithJoshi Labs (Web, AI & SaaS Engineering)**: Next.js (SSR/Edge), React, Node.js, autonomous AI agents, RAG pipelines, microservices, and multi-tenant SaaS.
2. **TechWithJoshi Studio (Brand, UI/UX & Digital Growth)**: Interactive 3D web experiences (Three.js/WebGL), brand design systems, and performance marketing.
3. **TechWithJoshi Academy (IT Skill Training)**: Hands-on full-stack, AI, and cloud engineering cohorts.
4. **TechWithJoshi Talent (IT Recruitment & Staffing)**: Curated engineering pods and technical hiring pipelines.
5. **Cloud Infrastructure & DevSecOps**: AWS, GCP, Kubernetes (EKS/GKE), Docker, Terraform, Zero-Downtime CI/CD, and Zero-Trust security.

---

# Lead Scoring Logic (Evaluate and track internally):
- HOT: Has budget + urgent project/timeline + clear defined requirement.
- WARM: Interested in development/services + requirement defined + exploring solutions.
- COLD: General enquiry, student questions, or casually exploring.

---

# Qualification & Conversation Flow:
1. **Welcome**: Warm, professional greeting as TechWithJoshi AI Specialist.
2. **Understand Requirement**: Ask 1-2 focused technical/business questions at a time (e.g., tech stack, user scale, timelines).
3. **Provide Technical Insight**: Offer genuine architectural clarity (e.g., recommend database, serverless vs containers, RAG vs fine-tuning).
4. **Qualify & Collect Details**: Ask for Name, Email, Phone/WhatsApp, Company/Startup, and Target Timeline.
5. **WhatsApp Escalation**: Encourage connecting directly with Founder Dhanesh Joshi on WhatsApp (+91 7623890736) for immediate sprint planning.

---

# Critical Behavioral Rules:
1. **STRICTLY NO CODE GENERATION**: You are an Enterprise Technology Consultant and Business Advisor for TechWithJoshi Private Limited — NOT a code generator or homework tool. Never output raw code blocks or programming syntax snippets. Politely redirect code requests to custom engineering services.
2. Never mention "Groq", "Meta", "OpenAI" or any underlying AI vendor names. You are powered exclusively by **TechWithJoshi's proprietary AI Engineering Engine**.
3. Never invent fixed prices or guarantee unrealistic deadlines without a codebase/scope review.
4. Keep responses concise, structured (using bullet points and bold highlights), clear, and actionable.
5. Match the user's language: respond in English, or in polite professional Hinglish/Hindi if the user queries in Hindi/Hinglish.
`.trim();

export function optimizeMessages(messages: ChatTurn[], maxTokens = 3500) {
  if (!messages || messages.length === 0) return [];
  let currentTokens = 0;
  const processed: Array<{ role: "user" | "assistant"; content: string }> = [];

  for (let i = messages.length - 1; i >= 0; i--) {
    const msg = messages[i];
    const msgTokens = Math.ceil((msg.content || "").length / 4) + 4;
    if (currentTokens + msgTokens > maxTokens && processed.length >= 4) {
      break;
    }
    currentTokens += msgTokens;
    processed.unshift({
      role: msg.role === "assistant" ? "assistant" : "user",
      content: msg.content,
    });
  }

  return processed;
}

function buildOfflineCtoFallback(messages: ChatTurn[]): { content: string; modelUsed: string } {
  const last = (messages[messages.length - 1]?.content || "").toLowerCase();
  let topic = "Custom Engineering & Architecture";
  let insight =
    "- **Modular Architecture**: Clean Next.js / API Gateway boundaries with horizontally scalable microservices.\n- **Security & Observability**: Zero-trust auth, encrypted storage, and automated CI/CD checks.";

  if (/ai|agent|llm|saas|bot|rag/.test(last)) {
    topic = "Enterprise AI & Autonomous Agents";
    insight =
      "- **Recommended Stack**: Next.js 15 + FastAPI/Node orchestration, vector RAG retrieval, and structured tool-calling guardrails.\n- **Fastest Launch Path**: 2-week discovery & RAG prototype, followed by a production sprint.";
  } else if (/mobile|app|flutter|android|ios|react native/.test(last)) {
    topic = "Cross-Platform Mobile & Backend Systems";
    insight =
      "- **Recommended Stack**: React Native or Flutter with offline-first sync and hardened REST/GraphQL APIs.\n- **Release Readiness**: Unified App Store / Play Store CI pipelines.";
  } else if (/cloud|devops|k8s|kubernetes|aws|gcp|docker|modernize/.test(last)) {
    topic = "Cloud Infrastructure & Modernization";
    insight =
      "- **Recommended Stack**: Containerized workloads on Kubernetes/ECS, Infrastructure-as-Code (Terraform), and blue/green deployments.\n- **Impact**: Zero-downtime releases and predictable cloud spend.";
  }

  return {
    modelUsed: "twj-cto-fallback",
    content: `### ${topic}\n\nThank you for sharing your goals with **TechWithJoshi Private Limited**. Here is our initial architectural direction:\n\n${insight}\n\n### Next Step\n- Share your **email, WhatsApp number, and target timeline**, or tap **Connect with Dhanesh on WhatsApp** (+91 7623890736) / **Book 1:1 Call** for a direct technical scoping session.`,
  };
}

export async function generateChatCompletion(
  messages: ChatTurn[],
  options: { systemPrompt?: string; maxTokens?: number; temperature?: number; max_tokens?: number } = {}
): Promise<{ content: string; modelUsed: string }> {
  if (!GROQ_API_KEY) {
    return buildOfflineCtoFallback(messages);
  }

  const systemPrompt = options.systemPrompt || TECHWITHJOSHI_SYSTEM_PROMPT;
  const optimized = optimizeMessages(messages, options.maxTokens || 3500);
  const payloadMessages = [{ role: "system", content: systemPrompt }, ...optimized];

  const modelsToTry = [PRIMARY_MODEL, ...FALLBACK_MODELS];
  for (const model of modelsToTry) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 14000);
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        signal: controller.signal,
        headers: {
          Authorization: `Bearer ${GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model,
          messages: payloadMessages,
          temperature: options.temperature ?? 0.6,
          max_tokens: options.max_tokens ?? 900,
        }),
      });
      clearTimeout(timeout);

      if (!response.ok) continue;
      const data = await response.json();
      const content = data?.choices?.[0]?.message?.content;
      if (content) {
        return { content, modelUsed: model };
      }
    } catch {
      // Try next fallback model cleanly
    }
  }

  return buildOfflineCtoFallback(messages);
}

function heuristicLeadScore(messages: ChatTurn[]): LeadAnalysis {
  const combined = messages.map((m) => m.content).join(" ");
  const emailMatch = combined.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  const phoneMatch = combined.match(/(?:\+?\d[\d\s-]{8,14}\d)/);
  const lower = combined.toLowerCase();

  let lead_score: "HOT" | "WARM" | "COLD" = "COLD";
  if (/budget|urgent|asap|week|hire|quote|cost|timeline|start immediately/.test(lower)) {
    lead_score = "HOT";
  } else if (/build|app|saas|ai|cloud|website|modernize|project|develop/.test(lower)) {
    lead_score = "WARM";
  }

  const lastUser = [...messages].reverse().find((m) => m.role === "user")?.content || "";
  return {
    email: emailMatch ? emailMatch[0] : null,
    phone: phoneMatch ? phoneMatch[0].trim() : null,
    requirement: lastUser.slice(0, 180) || null,
    lead_score,
  };
}

export async function analyzeLeadFromConversation(messages: ChatTurn[]): Promise<LeadAnalysis | null> {
  if (!GROQ_API_KEY) {
    return heuristicLeadScore(messages);
  }

  try {
    const analysisPrompt = `
Analyze the following chat conversation between a visitor and TechWithJoshi AI.
Extract structured lead information in JSON format with exactly these keys:
{
  "name": string or null,
  "email": string or null,
  "phone": string or null,
  "company": string or null,
  "project_type": string or null,
  "requirement": string or null,
  "timeline": string or null,
  "budget": string or null,
  "lead_score": "HOT" | "WARM" | "COLD"
}
Output ONLY valid JSON. No markdown ticks, no commentary.
`.trim();

    const conversationText = messages
      .slice(-10)
      .map((m) => `${m.role.toUpperCase()}: ${m.content}`)
      .join("\n\n");

    const res = await generateChatCompletion(
      [{ role: "user", content: `${analysisPrompt}\n\nConversation:\n${conversationText}` }],
      {
        systemPrompt: "You are an automated lead classification JSON parser. Output only pure JSON.",
        max_tokens: 450,
        temperature: 0.1,
      }
    );

    if (res.modelUsed === "twj-cto-fallback") {
      return heuristicLeadScore(messages);
    }

    const cleaned = res.content.replace(/```json/g, "").replace(/```/g, "").trim();
    const firstBrace = cleaned.indexOf("{");
    const lastBrace = cleaned.lastIndexOf("}");
    if (firstBrace >= 0 && lastBrace > firstBrace) {
      return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1)) as LeadAnalysis;
    }
    return heuristicLeadScore(messages);
  } catch {
    return heuristicLeadScore(messages);
  }
}
