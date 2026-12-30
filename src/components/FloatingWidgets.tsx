"use client";

import React, { useEffect, useState } from "react";
import { Bot, CalendarCheck, MessageCircle, MessageSquareText, X } from "lucide-react";
import AiChatWidget from "./AiChatWidget";
import CalModal from "./CalModal";

export default function FloatingWidgets() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isCalOpen, setIsCalOpen] = useState(false);

  useEffect(() => {
    const openChatHandler = () => {
      setIsMenuOpen(false);
      setIsChatOpen(true);
    };
    const openCalHandler = () => {
      setIsMenuOpen(false);
      setIsCalOpen(true);
    };
    window.addEventListener("twj:open-ai-chat", openChatHandler);
    window.addEventListener("twj:open-cal-modal", openCalHandler);
    return () => {
      window.removeEventListener("twj:open-ai-chat", openChatHandler);
      window.removeEventListener("twj:open-cal-modal", openCalHandler);
    };
  }, []);

  const handleWhatsAppClick = () => {
    let name = "";
    try {
      name = localStorage.getItem("twj_visitor_name") || "";
    } catch {}
    const text = name.trim()
      ? `Hi Dhanesh, my name is ${name.trim()}. I visited TechWithJoshi and would like to discuss a project.`
      : "Hi Dhanesh / TechWithJoshi Team, I would like to discuss an engineering project.";
    window.open(`https://wa.me/917623890736?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setIsMenuOpen(false);
  };

  return (
    <>
      <AiChatWidget
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        onOpenCal={() => {
          setIsChatOpen(false);
          setIsCalOpen(true);
        }}
        hideFloatingTrigger={true}
      />

      <CalModal isOpen={isCalOpen} onClose={() => setIsCalOpen(false)} />

      {/* Backdrop when Speed-Dial Panel is Open */}
      {isMenuOpen && !isChatOpen && (
        <div
          onClick={() => setIsMenuOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99988,
            background: "rgba(4, 16, 26, 0.56)",
            backdropFilter: "blur(5px)",
            WebkitBackdropFilter: "blur(5px)",
          }}
        />
      )}

      {/* Unified Floating Actions Hub (Obsidian Slate + Cyan Accent) */}
      {!isChatOpen && (
        <div className="floating-quick-connect">
          {isMenuOpen && (
            <div
              className="twj-speed-dial-panel"
              style={{
                width: "320px",
                maxWidth: "calc(100vw - 36px)",
                background: "rgba(13, 17, 24, 0.96)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: "1px solid var(--line-strong)",
                borderRadius: "20px",
                boxShadow: "0 24px 55px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(0, 194, 255, 0.14)",
                padding: "16px",
                marginBottom: "14px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                zIndex: 99995,
              }}
            >
              {/* Header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingBottom: "10px",
                  borderBottom: "1px solid var(--line)",
                }}
              >
                <div>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "11px",
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      color: "var(--accent)",
                      textTransform: "uppercase",
                      display: "flex",
                    }}
                  >
                    QUICK CONNECT
                  </span>
                  <div style={{ fontSize: "12px", color: "var(--ink-muted)", marginTop: "2px" }}>
                    Choose how you&apos;d like to connect
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Close Quick Connect"
                  style={{
                    background: "var(--bg-soft)",
                    border: "1px solid var(--line)",
                    color: "var(--ink-muted)",
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <X size={14} />
                </button>
              </div>

              {/* Action 1: TechWithJoshi AI */}
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsChatOpen(true);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "10px 12px",
                  borderRadius: "14px",
                  background: "var(--bg-soft)",
                  border: "1px solid rgba(0, 194, 255, 0.35)",
                  cursor: "pointer",
                  textAlign: "left",
                  width: "100%",
                }}
              >
                <div
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "12px",
                    background: "linear-gradient(135deg, #00c2ff 0%, #0284c7 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#04101a",
                    flexShrink: 0,
                  }}
                >
                  <Bot size={20} strokeWidth={2.2} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "13.5px", fontWeight: 700, color: "var(--ink)" }}>
                      TechWithJoshi AI
                    </span>
                    <span
                      style={{
                        fontSize: "10px",
                        fontWeight: 700,
                        color: "#34d399",
                        background: "rgba(16, 185, 129, 0.14)",
                        border: "1px solid rgba(16, 185, 129, 0.32)",
                        padding: "2px 6px",
                        borderRadius: "10px",
                      }}
                    >
                      Online
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "11px",
                      color: "var(--ink-muted)",
                      margin: "2px 0 0",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    Tech stack, architecture &amp; scope
                  </p>
                </div>
              </button>

              {/* Action 2: Schedule 1:1 Call */}
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsCalOpen(true);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "10px 12px",
                  borderRadius: "14px",
                  background: "var(--bg-soft)",
                  border: "1px solid var(--line-strong)",
                  cursor: "pointer",
                  textAlign: "left",
                  width: "100%",
                }}
              >
                <div
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "12px",
                    background: "rgba(56, 189, 248, 0.15)",
                    border: "1px solid rgba(56, 189, 248, 0.35)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--focus)",
                    flexShrink: 0,
                  }}
                >
                  <CalendarCheck size={19} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "13.5px", fontWeight: 700, color: "var(--ink)" }}>
                      Schedule 1:1 Call
                    </span>
                    <span
                      style={{
                        fontSize: "10px",
                        fontWeight: 700,
                        color: "var(--focus)",
                        background: "rgba(56, 189, 248, 0.14)",
                        border: "1px solid rgba(56, 189, 248, 0.3)",
                        padding: "2px 6px",
                        borderRadius: "10px",
                      }}
                    >
                      Cal.com
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "11px",
                      color: "var(--ink-muted)",
                      margin: "2px 0 0",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    Direct video consultation with Dhanesh
                  </p>
                </div>
              </button>

              {/* Action 3: Chat on WhatsApp */}
              <button
                type="button"
                onClick={handleWhatsAppClick}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "10px 12px",
                  borderRadius: "14px",
                  background: "var(--bg-soft)",
                  border: "1px solid rgba(37, 211, 102, 0.35)",
                  cursor: "pointer",
                  textAlign: "left",
                  width: "100%",
                }}
              >
                <div
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "12px",
                    background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#ffffff",
                    flexShrink: 0,
                  }}
                >
                  <MessageCircle size={20} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "13.5px", fontWeight: 700, color: "var(--ink)" }}>
                      Chat on WhatsApp
                    </span>
                    <span
                      style={{
                        fontSize: "10px",
                        fontWeight: 700,
                        color: "#34d399",
                        background: "rgba(37, 211, 102, 0.14)",
                        border: "1px solid rgba(37, 211, 102, 0.32)",
                        padding: "2px 6px",
                        borderRadius: "10px",
                      }}
                    >
                      Instant
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "11px",
                      color: "var(--ink-muted)",
                      margin: "2px 0 0",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    Instant direct inquiry &amp; consultation
                  </p>
                </div>
              </button>
            </div>
          )}

          {/* Main Unified FAB + Pill */}
          <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
            {!isMenuOpen && (
              <button
                type="button"
                className="twj-fab-pill"
                onClick={() => setIsMenuOpen(true)}
                style={{
                  marginRight: "12px",
                  background: "rgba(13, 17, 24, 0.94)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid var(--line-strong)",
                  color: "var(--ink)",
                  padding: "8px 16px",
                  borderRadius: "999px",
                  fontSize: "12.5px",
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                  cursor: "pointer",
                  boxShadow: "0 10px 28px rgba(0, 0, 0, 0.52)",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <span
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: "var(--accent)",
                    boxShadow: "0 0 8px rgba(0, 194, 255, 0.85)",
                  }}
                />
                <span>TechWithJoshi AI • Connect</span>
              </button>
            )}

            <button
              type="button"
              className="twj-fab-btn"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label="Toggle Quick Connect Options"
              style={{
                position: "relative",
                width: "56px",
                height: "56px",
                borderRadius: "50%",
                background: isMenuOpen
                  ? "var(--bg-elev)"
                  : "linear-gradient(135deg, #00c2ff 0%, #0284c7 100%)",
                color: isMenuOpen ? "var(--ink)" : "#04101a",
                border: isMenuOpen
                  ? "1px solid var(--line-strong)"
                  : "2px solid rgba(242, 245, 250, 0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: isMenuOpen
                  ? "0 12px 32px rgba(0, 0, 0, 0.65)"
                  : "0 10px 30px rgba(0, 194, 255, 0.35)",
                cursor: "pointer",
                zIndex: 99996,
              }}
            >
              {isMenuOpen ? <X size={22} /> : <MessageSquareText size={23} strokeWidth={2.2} />}
              {!isMenuOpen && (
                <span
                  style={{
                    position: "absolute",
                    top: "2px",
                    right: "2px",
                    width: "13px",
                    height: "13px",
                    borderRadius: "50%",
                    background: "#34d399",
                    border: "2px solid #07090d",
                  }}
                />
              )}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
