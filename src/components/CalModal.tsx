"use client";

import React from "react";
import { Calendar, X } from "lucide-react";

interface CalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CalModal({ isOpen, onClose }: CalModalProps) {
  if (!isOpen) return null;

  const calLink = process.env.NEXT_PUBLIC_CAL_LINK || "https://cal.com/dhanesh-joshi/30min";

  return (
    <div
      className="cal-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Book a Free Consultation"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "rgba(4, 16, 26, 0.86)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        zIndex: 99999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
    >
      <div
        className="cal-modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "960px",
          height: "85vh",
          maxHeight: "750px",
          background: "var(--bg-elev)",
          borderRadius: "18px",
          border: "1px solid var(--line-strong)",
          boxShadow: "0 25px 60px rgba(0, 0, 0, 0.75)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          style={{
            padding: "16px 24px",
            borderBottom: "1px solid var(--line)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "var(--bg-soft)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "10px",
                background: "linear-gradient(135deg, #00c2ff 0%, #0284c7 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#04101a",
              }}
            >
              <Calendar size={19} />
            </div>
            <div>
              <h5 style={{ margin: 0, color: "var(--ink)", fontSize: "17px", fontWeight: 700 }}>
                Book a Free Consultation
              </h5>
              <span style={{ color: "var(--ink-muted)", fontSize: "13px" }}>
                30 Min Meeting with Dhanesh Joshi (TechWithJoshi Private Limited)
              </span>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close consultation modal"
            onClick={onClose}
            style={{
              background: "var(--bg-elev)",
              border: "1px solid var(--line)",
              color: "var(--ink)",
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ flex: 1, position: "relative", background: "var(--bg)" }}>
          <iframe
            src={calLink}
            style={{
              width: "100%",
              height: "100%",
              border: "none",
            }}
            title="Book 30 Min Meeting with Dhanesh Joshi"
          />
        </div>
      </div>
    </div>
  );
}
