"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Bot,
  CalendarCheck,
  MessageCircle,
  RotateCcw,
  Send,
  UserCheck,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp?: string | Date;
  isNamePrompt?: boolean;
}

interface LeadData {
  name?: string;
  email?: string;
  phone?: string;
  project_type?: string;
  requirement?: string;
  timeline?: string;
  lead_score?: string;
}

interface AiChatWidgetProps {
  onOpenCal?: () => void;
  isOpen?: boolean;
  onClose?: () => void;
  hideFloatingTrigger?: boolean;
}

function FormattedAiMessage({ content, isUser }: { content: string; isUser: boolean }) {
  if (!content) return null;
  if (isUser) return <span>{content}</span>;

  const lines = content.split("\n");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      {lines.map((line, lIdx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={lIdx} style={{ height: "4px" }} />;

        const isH3 = trimmed.startsWith("### ");
        const isH2 = trimmed.startsWith("## ");
        const isBullet =
          trimmed.startsWith("- ") || trimmed.startsWith("* ") || /^\d+\.\s/.test(trimmed);

        let cleanLine = trimmed;
        if (isH3) cleanLine = trimmed.replace(/^###\s+/, "");
        else if (isH2) cleanLine = trimmed.replace(/^##\s+/, "");
        else if (isBullet) cleanLine = trimmed.replace(/^([-*]|\d+\.)\s+/, "");

        const parts: React.ReactNode[] = [];
        const regex = /(\*\*.*?\*\*|\*.*?\*|`.*?`)/g;
        let lastIdx = 0;
        let match: RegExpExecArray | null;

        while ((match = regex.exec(cleanLine)) !== null) {
          if (match.index > lastIdx) {
            parts.push(cleanLine.substring(lastIdx, match.index));
          }
          const token = match[0];
          if (token.startsWith("**") && token.endsWith("**") && token.length >= 4) {
            parts.push(
              <strong key={`${lIdx}-${match.index}`} style={{ color: "#33d6ff", fontWeight: 700 }}>
                {token.slice(2, -2)}
              </strong>
            );
          } else if (token.startsWith("*") && token.endsWith("*") && token.length >= 2) {
            parts.push(
              <em key={`${lIdx}-${match.index}`} style={{ color: "#cbd5e1", fontStyle: "italic" }}>
                {token.slice(1, -1)}
              </em>
            );
          } else if (token.startsWith("`") && token.endsWith("`") && token.length >= 2) {
            parts.push(
              <code
                key={`${lIdx}-${match.index}`}
                style={{
                  background: "rgba(0, 194, 255, 0.14)",
                  color: "#33d6ff",
                  padding: "1px 5px",
                  borderRadius: "4px",
                  fontSize: "12px",
                }}
              >
                {token.slice(1, -1)}
              </code>
            );
          }
          lastIdx = regex.lastIndex;
        }

        if (lastIdx < cleanLine.length) {
          parts.push(cleanLine.substring(lastIdx));
        }

        if (isH2 || isH3) {
          return (
            <div
              key={lIdx}
              style={{
                fontSize: "14px",
                fontWeight: 800,
                color: "var(--ink)",
                marginTop: "6px",
                borderBottom: "1px solid var(--line)",
                paddingBottom: "3px",
              }}
            >
              {parts}
            </div>
          );
        }

        if (isBullet) {
          return (
            <div key={lIdx} style={{ display: "flex", alignItems: "flex-start", gap: "8px", paddingLeft: "4px" }}>
              <span style={{ color: "var(--accent)", fontSize: "12px", lineHeight: 1.5 }}>✦</span>
              <span style={{ flex: 1 }}>{parts}</span>
            </div>
          );
        }

        return <div key={lIdx}>{parts}</div>;
      })}
    </div>
  );
}

const QUICK_PROMPTS = [
  "🚀 Build an AI SaaS or Agent",
  "💻 Custom Web & Mobile App",
  "☁️ Cloud Architecture & DevOps",
  "⚡ Modernize Existing Codebase",
  "💼 Request Project Cost & Timeline",
];

export default function AiChatWidget({
  onOpenCal,
  isOpen: propIsOpen,
  onClose: propOnClose,
  hideFloatingTrigger = false,
}: AiChatWidgetProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const isControlled = typeof propIsOpen === "boolean";
  const isOpen = isControlled ? propIsOpen : internalIsOpen;

  const [sessionId, setSessionId] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [nameInput, setNameInput] = useState("");
  const [userName, setUserName] = useState("");
  const [loading, setLoading] = useState(false);
  const [leadData, setLeadData] = useState<LeadData | null>(null);
  const [leadScore, setLeadScore] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const handleClose = () => {
    if (isControlled && propOnClose) propOnClose();
    else setInternalIsOpen(false);
  };

  const handleToggle = () => {
    if (isControlled && propOnClose) {
      if (isOpen) propOnClose();
    } else {
      setInternalIsOpen((prev) => !prev);
    }
  };

  const playAudioChime = useCallback(
    (type: "send" | "receive" = "receive") => {
      if (!soundEnabled || typeof window === "undefined") return;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        if (ctx.state === "suspended") {
          void ctx.resume();
        }
        const now = ctx.currentTime;

        if (type === "send") {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(460, now);
          osc.frequency.exponentialRampToValueAtTime(840, now + 0.09);
          gain.gain.setValueAtTime(0.12, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.12);
        } else {
          const osc1 = ctx.createOscillator();
          const gain1 = ctx.createGain();
          osc1.type = "sine";
          osc1.frequency.setValueAtTime(587.33, now);
          gain1.gain.setValueAtTime(0.14, now);
          gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
          osc1.connect(gain1);
          gain1.connect(ctx.destination);
          osc1.start(now);
          osc1.stop(now + 0.26);

          const osc2 = ctx.createOscillator();
          const gain2 = ctx.createGain();
          osc2.type = "sine";
          osc2.frequency.setValueAtTime(880, now + 0.065);
          gain2.gain.setValueAtTime(0.11, now + 0.065);
          gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
          osc2.connect(gain2);
          gain2.connect(ctx.destination);
          osc2.start(now + 0.065);
          osc2.stop(now + 0.35);
        }
      } catch {
        // Ignore audio restrictions silently
      }
    },
    [soundEnabled]
  );

  const extractCleanName = (raw: string) => {
    let text = (raw || "")
      .replace(/^(my name is|i am|i'm|this is|call me|myself|hey i am|hello i am)\s+/i, "")
      .trim();
    text = text.replace(/[.!?,].*$/, "").trim();
    if (!text) text = (raw || "").trim();
    return text
      .split(/\s+/)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(" ");
  };

  useEffect(() => {
    let storedSession = "";
    let savedName = "";
    try {
      savedName = localStorage.getItem("twj_visitor_name") || "";
      if (savedName) setUserName(savedName);

      storedSession = localStorage.getItem("twj_ai_session_id") || "";
      if (!storedSession) {
        storedSession = `twj_sess_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
        localStorage.setItem("twj_ai_session_id", storedSession);
      }
      setSessionId(storedSession);
    } catch {
      storedSession = `twj_sess_${Date.now()}`;
      setSessionId(storedSession);
    }

    const setWelcomeFallback = () => {
      if (savedName) {
        setMessages([
          {
            id: "welcome_saved",
            role: "assistant",
            content: `👋 **Welcome back, ${savedName}!**\n\nI am your dedicated enterprise technology & architecture specialist for **TechWithJoshi Private Limited**.\n\nWhether you're looking to build an **AI SaaS**, develop **custom web/mobile apps**, or architect **cloud infrastructure**, I'm here to assist!\n\nWhat kind of digital product are you planning to build?`,
          },
        ]);
      } else {
        setMessages([
          {
            id: "welcome_name_req",
            role: "assistant",
            content:
              "👋 **Hello! Welcome to TechWithJoshi.**\n\nI am your dedicated technology & enterprise architecture specialist.\n\nTo get started and personalize your project consultation, **may I know your name?**",
            isNamePrompt: true,
          },
        ]);
      }
    };

    if (storedSession) {
      fetch(`/api/ai/chat?sessionId=${encodeURIComponent(storedSession)}`)
        .then((res) => res.json())
        .then((data) => {
          if (data && Array.isArray(data.messages) && data.messages.length > 0) {
            setMessages(data.messages);
            if (data.leadData) {
              setLeadData(data.leadData);
              if (data.leadData.name && !savedName) {
                setUserName(data.leadData.name);
                try {
                  localStorage.setItem("twj_visitor_name", data.leadData.name);
                } catch {}
              }
            }
            if (data.leadScore) setLeadScore(data.leadScore);
          } else {
            setWelcomeFallback();
          }
        })
        .catch(setWelcomeFallback);
    } else {
      setWelcomeFallback();
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleNameSubmit = (providedName?: string) => {
    const raw = (providedName || nameInput || inputMessage).trim();
    if (!raw) return;

    const clean = extractCleanName(raw);
    try {
      localStorage.setItem("twj_visitor_name", clean);
    } catch {}
    setUserName(clean);
    setNameInput("");
    setInputMessage("");

    const userMsg: ChatMessage = {
      id: `msg_u_${Date.now()}`,
      role: "user",
      content: raw,
    };

    const welcomeReply: ChatMessage = {
      id: `msg_w_${Date.now()}`,
      role: "assistant",
      content: `🎉 **Welcome, ${clean}!** Wonderful to connect with you.\n\nAt **TechWithJoshi**, we engineer enterprise **AI Systems & SaaS**, build scalable **Web & Mobile Apps**, modernize existing codebases, and deploy high-performance **Cloud Architectures**.\n\nWhat kind of digital product or software challenge are you looking to solve?`,
    };

    setMessages((prev) => [...prev, userMsg, welcomeReply]);
    playAudioChime("send");
    setTimeout(() => playAudioChime("receive"), 320);

    fetch("/api/ai/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionId,
        message: `Visitor introduced themselves as: ${clean}`,
        userDetails: { name: clean },
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data?.leadData) setLeadData(data.leadData);
      })
      .catch(() => null);
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || loading) return;

    if (!userName) {
      handleNameSubmit(text);
      return;
    }

    setInputMessage("");
    const tempUserMsg: ChatMessage = {
      id: `msg_u_${Date.now()}`,
      role: "user",
      content: text,
    };

    setMessages((prev) => [...prev, tempUserMsg]);
    playAudioChime("send");
    setLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          message: text,
          userDetails: { name: userName },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to reach AI");

      const aiMsg: ChatMessage = {
        id: `msg_a_${Date.now()}`,
        role: "assistant",
        content: data.response,
      };
      setMessages((prev) => [...prev, aiMsg]);
      playAudioChime("receive");
      if (data.leadData) setLeadData(data.leadData);
      if (data.leadScore) setLeadScore(data.leadScore);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "I am momentarily recalibrating. You can directly connect with Founder Dhanesh Joshi on WhatsApp at +91 7623890736.";
      setMessages((prev) => [
        ...prev,
        {
          id: `msg_err_${Date.now()}`,
          role: "assistant",
          content: `⚠️ ${msg}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleResetChat = () => {
    const newSession = `twj_sess_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    try {
      localStorage.setItem("twj_ai_session_id", newSession);
      localStorage.removeItem("twj_visitor_name");
    } catch {}
    setSessionId(newSession);
    setLeadData(null);
    setLeadScore(null);
    setUserName("");
    setMessages([
      {
        id: "welcome_reset",
        role: "assistant",
        content:
          "👋 **Hello! TechWithJoshi AI restarted.**\n\nBefore we begin, **may I know your name?**",
        isNamePrompt: true,
      },
    ]);
  };

  const getWhatsAppLeadLink = () => {
    const name = userName || leadData?.name || "Website Visitor";
    const project = leadData?.project_type || "Software Development & AI Solutions";
    const req = leadData?.requirement || "Discuss project scope & engineering sprint";
    const timeline = leadData?.timeline || "Immediate / 1-3 Months";

    const text = `Hi Dhanesh,\n\nMy name is ${name}.\nI connected with TechWithJoshi AI on your website:\n• Name: ${name}\n• Project: ${project}\n• Timeline: ${timeline}\n• Requirement: ${req}\n\nI would like to discuss next steps and project estimation.`;
    return `https://wa.me/917623890736?text=${encodeURIComponent(text)}`;
  };

  return (
    <>
      {!hideFloatingTrigger && (
        <button
          type="button"
          onClick={handleToggle}
          aria-label="Toggle TechWithJoshi AI Assistant"
          style={{
            position: "fixed",
            bottom: "28px",
            right: "28px",
            width: "56px",
            height: "56px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #00c2ff 0%, #0284c7 100%)",
            color: "#04101a",
            border: "2px solid rgba(242, 245, 250, 0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 10px 30px rgba(0, 194, 255, 0.35)",
            cursor: "pointer",
            zIndex: 99990,
          }}
        >
          {isOpen ? <X size={22} /> : <Bot size={24} />}
        </button>
      )}

      {isOpen && (
        <div
          className="ai-chat-window"
          role="dialog"
          aria-modal="false"
          aria-label="TechWithJoshi AI Specialist"
          style={{
            position: "fixed",
            bottom: "95px",
            right: "25px",
            width: "410px",
            maxWidth: "calc(100vw - 40px)",
            height: "620px",
            maxHeight: "calc(100vh - 120px)",
            background: "rgba(7, 9, 13, 0.98)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid var(--line-strong)",
            borderRadius: "20px",
            boxShadow: "0 25px 55px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(0, 194, 255, 0.14)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            zIndex: 99999,
            fontFamily: "var(--font-sans)",
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: "16px 18px",
              background: "var(--bg-elev)",
              borderBottom: "1px solid var(--line)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "12px",
                  background: "linear-gradient(135deg, #00c2ff 0%, #0284c7 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#04101a",
                }}
              >
                <Bot size={20} strokeWidth={2.2} />
              </div>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <h4 style={{ margin: 0, fontSize: "15px", fontWeight: 800, color: "var(--ink)" }}>
                    TechWithJoshi <span style={{ color: "var(--accent)" }}>AI</span>
                  </h4>
                  <span
                    style={{
                      background: "rgba(0, 194, 255, 0.14)",
                      border: "1px solid rgba(0, 194, 255, 0.35)",
                      color: "var(--accent-bright)",
                      fontSize: "10px",
                      fontWeight: 700,
                      padding: "2px 6px",
                      borderRadius: "10px",
                    }}
                  >
                    CTO Level
                  </span>
                </div>
                <div style={{ fontSize: "11px", color: "var(--ink-muted)", display: "flex", alignItems: "center", gap: "5px" }}>
                  <span
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: "#34d399",
                      display: "inline-block",
                    }}
                  />
                  <span>{userName ? `Assisting ${userName}` : "Technology & Business Specialist"}</span>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <button
                type="button"
                onClick={() => setSoundEnabled((prev) => !prev)}
                title={soundEnabled ? "Mute Audio Notifications" : "Enable Audio Notifications"}
                aria-label="Toggle notification chimes"
                style={{
                  background: soundEnabled ? "rgba(0, 194, 255, 0.12)" : "var(--bg-soft)",
                  border: soundEnabled
                    ? "1px solid rgba(0, 194, 255, 0.35)"
                    : "1px solid var(--line)",
                  color: soundEnabled ? "var(--accent)" : "var(--ink-muted)",
                  width: "30px",
                  height: "30px",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
              </button>
              <button
                type="button"
                onClick={handleResetChat}
                title="Restart Chat"
                aria-label="Restart Chat"
                style={{
                  background: "var(--bg-soft)",
                  border: "1px solid var(--line)",
                  color: "var(--ink-muted)",
                  width: "30px",
                  height: "30px",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <RotateCcw size={14} />
              </button>
              <button
                type="button"
                onClick={handleClose}
                title="Close Window"
                aria-label="Close AI Chat"
                style={{
                  background: "var(--bg-soft)",
                  border: "1px solid var(--line)",
                  color: "var(--ink-muted)",
                  width: "30px",
                  height: "30px",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {/* Lead Status Bar */}
          {(leadScore || leadData?.requirement) && (
            <div
              style={{
                background: "var(--bg-soft)",
                borderBottom: "1px solid var(--line)",
                padding: "8px 16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontSize: "12px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span>{leadScore === "HOT" ? "🔥" : leadScore === "WARM" ? "🟡" : "🔵"}</span>
                <span style={{ fontWeight: 700, color: "var(--ink)" }}>
                  {leadScore === "HOT"
                    ? "High-Priority Requirement Identified"
                    : leadScore === "WARM"
                      ? "Project Requirement Registered"
                      : "General Technology Consultation"}
                </span>
              </div>
              <a
                href={getWhatsAppLeadLink()}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: "#16a34a",
                  color: "#ffffff",
                  padding: "4px 9px",
                  borderRadius: "6px",
                  fontSize: "11px",
                  fontWeight: 700,
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <MessageCircle size={12} />
                <span>Connect</span>
              </a>
            </div>
          )}

          {/* Message Stream */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              background: "var(--bg)",
            }}
          >
            {messages.map((m, idx) => {
              const isUser = m.role === "user";
              return (
                <div
                  key={m.id || idx}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: isUser ? "flex-end" : "flex-start",
                  }}
                >
                  <div
                    style={{
                      maxWidth: "88%",
                      padding: "12px 16px",
                      borderRadius: isUser ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                      background: isUser
                        ? "linear-gradient(135deg, #0284c7 0%, #0369a1 100%)"
                        : "var(--bg-soft)",
                      border: isUser
                        ? "1px solid rgba(56, 189, 248, 0.45)"
                        : "1px solid var(--line)",
                      color: isUser ? "#ffffff" : "var(--ink)",
                      fontSize: "13.5px",
                      lineHeight: 1.55,
                      whiteSpace: "pre-wrap",
                      wordBreak: "break-word",
                    }}
                  >
                    <FormattedAiMessage content={m.content} isUser={isUser} />
                  </div>
                  <span style={{ fontSize: "10px", color: "var(--ink-muted)", marginTop: "4px", padding: "0 4px" }}>
                    {isUser ? "You" : "TechWithJoshi AI"}
                  </span>
                </div>
              );
            })}

            {/* Name Collection Card */}
            {!userName && (
              <div
                style={{
                  background: "var(--bg-elev)",
                  border: "1px solid rgba(0, 194, 255, 0.35)",
                  borderRadius: "14px",
                  padding: "14px 16px",
                  maxWidth: "92%",
                  alignSelf: "flex-start",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    marginBottom: "8px",
                    color: "var(--accent)",
                    fontSize: "12px",
                    fontWeight: 700,
                  }}
                >
                  <UserCheck size={14} />
                  <span>Enter your name to personalize your consultation:</span>
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleNameSubmit();
                  }}
                  style={{ display: "flex", gap: "8px" }}
                >
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="Your Name (e.g. Rahul Sharma)"
                    style={{
                      flex: 1,
                      padding: "8px 12px",
                      background: "var(--bg)",
                      border: "1px solid var(--line-strong)",
                      borderRadius: "8px",
                      color: "var(--ink)",
                      fontSize: "13px",
                      outline: "none",
                    }}
                  />
                  <button
                    type="submit"
                    disabled={!nameInput.trim()}
                    style={{
                      background: nameInput.trim() ? "var(--accent)" : "var(--bg-soft)",
                      border: "none",
                      color: nameInput.trim() ? "#04101a" : "var(--ink-muted)",
                      padding: "8px 14px",
                      borderRadius: "8px",
                      fontSize: "12px",
                      fontWeight: 800,
                      cursor: nameInput.trim() ? "pointer" : "default",
                    }}
                  >
                    Continue →
                  </button>
                </form>
              </div>
            )}

            {/* Typing Indicator */}
            {loading && (
              <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 4px" }}>
                <div
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "8px",
                    background: "rgba(0, 194, 255, 0.14)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--accent)",
                  }}
                >
                  <Bot size={15} />
                </div>
                <div
                  style={{
                    background: "var(--bg-soft)",
                    border: "1px solid var(--line)",
                    padding: "10px 14px",
                    borderRadius: "16px 16px 16px 4px",
                    fontSize: "12px",
                    color: "var(--accent-bright)",
                  }}
                >
                  Architecting response…
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Action Hub */}
          <div
            style={{
              padding: "10px 14px",
              background: "var(--bg-elev)",
              borderTop: "1px solid var(--line)",
            }}
          >
            {messages.length <= 2 && (
              <div
                style={{
                  display: "flex",
                  gap: "6px",
                  overflowX: "auto",
                  paddingBottom: "8px",
                  scrollbarWidth: "none",
                }}
              >
                {QUICK_PROMPTS.map((prompt, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleSendMessage(prompt)}
                    style={{
                      background: "var(--bg-soft)",
                      border: "1px solid var(--line-strong)",
                      color: "var(--ink)",
                      fontSize: "11px",
                      fontWeight: 600,
                      padding: "5px 10px",
                      borderRadius: "20px",
                      whiteSpace: "nowrap",
                      cursor: "pointer",
                    }}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            <div style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
              <a
                href={getWhatsAppLeadLink()}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
                  color: "#ffffff",
                  padding: "7px 12px",
                  borderRadius: "8px",
                  fontSize: "12px",
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                <MessageCircle size={14} />
                <span>Connect with Dhanesh on WhatsApp</span>
              </a>

              {onOpenCal && (
                <button
                  type="button"
                  onClick={onOpenCal}
                  style={{
                    background: "var(--bg-soft)",
                    border: "1px solid rgba(0, 194, 255, 0.35)",
                    color: "var(--accent)",
                    padding: "7px 12px",
                    borderRadius: "8px",
                    fontSize: "12px",
                    fontWeight: 700,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                  title="Book Call"
                >
                  <CalendarCheck size={14} />
                  <span>Call</span>
                </button>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleSendMessage();
              }}
              style={{ display: "flex", gap: "8px", alignItems: "center" }}
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder={
                  !userName
                    ? "Enter your name to begin..."
                    : "Ask about tech stack, pricing, AI SaaS, timeline..."
                }
                style={{
                  flex: 1,
                  padding: "11px 14px",
                  background: "var(--bg-soft)",
                  border: "1px solid var(--line-strong)",
                  borderRadius: "10px",
                  color: "var(--ink)",
                  fontSize: "13px",
                  outline: "none",
                }}
              />
              <button
                type="submit"
                disabled={loading || !inputMessage.trim()}
                aria-label="Send message"
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "10px",
                  background:
                    !inputMessage.trim() || loading
                      ? "var(--bg-soft)"
                      : "var(--accent)",
                  border: "none",
                  color: !inputMessage.trim() || loading ? "var(--ink-muted)" : "#04101a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: !inputMessage.trim() || loading ? "not-allowed" : "pointer",
                }}
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
