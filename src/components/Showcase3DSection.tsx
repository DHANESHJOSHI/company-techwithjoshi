"use client";

import React, { useState } from "react";
import { Blocks, Box, Cpu, Database, Pause, Play, RefreshCw, Rotate3d, Server } from "lucide-react";
import Scene3DWorkstation, { HardwareModelId } from "./Scene3DWorkstation";

const MODELS: {
  id: HardwareModelId;
  label: string;
  subtitle: string;
  icon: "database" | "blockchain" | "server" | "ai";
}[] = [
  {
    id: "database-cluster",
    label: "Cloud Database Cluster",
    subtitle: "Multi-tier distributed PostgreSQL & Vector storage platters with active read/write shard nodes",
    icon: "database",
  },
  {
    id: "blockchain-mesh",
    label: "Blockchain Ledger Mesh",
    subtitle: "6-node cryptographic block ring linked to a central Merkle validator core",
    icon: "blockchain",
  },
  {
    id: "server-rack",
    label: "Industry 4.0 Server Rack",
    subtitle: "6-blade rackmount edge AI cluster with live holographic telemetry panel",
    icon: "server",
  },
  {
    id: "ai-workstation",
    label: "AI Engineering Rig",
    subtitle: "Ultrawide neural-topology workstation, liquid-cooled tower & mechanical console",
    icon: "ai",
  },
];

function ModelIcon({ type }: { type: "database" | "blockchain" | "server" | "ai" }) {
  if (type === "database") return <Database size={14} />;
  if (type === "blockchain") return <Blocks size={14} />;
  if (type === "server") return <Server size={14} />;
  if (type === "ai") return <Cpu size={14} />;
  return <Box size={14} />;
}

export default function Showcase3DSection() {
  const [mode, setMode] = useState<HardwareModelId>("database-cluster");
  const [autoRotate, setAutoRotate] = useState(true);
  const [wireframe, setWireframe] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);

  const activeInfo = MODELS.find((m) => m.id === mode) ?? MODELS[0];

  return (
    <section
      id="3d-studio"
      style={{
        background: "radial-gradient(circle at 50% 55%, rgba(0, 194, 255, 0.1), transparent 58%), var(--bg)",
        color: "var(--ink)",
        padding: "var(--section-py) 0",
        borderBottom: "1px solid var(--line)",
      }}
    >
      <div className="twj-container">
        {/* Header */}
        <div
          data-reveal
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "24px",
            paddingBottom: "28px",
            borderBottom: "1px solid var(--line)",
          }}
        >
          <div>
            <div className="twj-eyebrow" style={{ marginBottom: "12px" }}>
              06 // Interactive 3D Infrastructure
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--step-4)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                margin: 0,
                lineHeight: 1.05,
              }}
            >
              Spatial{" "}
              <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", color: "var(--accent)" }}>
                3D Architecture
              </span>
            </h2>
          </div>

          {/* Native IT 3D Model Switcher */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {MODELS.map((m) => {
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={`vert-ref-tab-btn ${active ? "is-active" : ""}`}
                >
                  <ModelIcon type={m.icon} />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Minimal Toolbar Row */}
        <div
          style={{
            padding: "16px 0",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
          }}
        >
          <div style={{ fontSize: "14px", color: "var(--ink-muted)" }}>
            <strong style={{ color: "var(--ink)" }}>{activeInfo.label}</strong> — {activeInfo.subtitle}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            <button type="button" onClick={() => setAutoRotate((v) => !v)} style={toolBtnStyle(autoRotate)}>
              {autoRotate ? <Pause size={14} /> : <Play size={14} />}
              <span>{autoRotate ? "Pause Spin" : "Auto Spin"}</span>
            </button>
            <button type="button" onClick={() => setWireframe((v) => !v)} style={toolBtnStyle(wireframe)}>
              <Rotate3d size={14} />
              <span>Wireframe</span>
            </button>
            <button type="button" onClick={() => setResetSignal((n) => n + 1)} style={toolBtnStyle(false)}>
              <RefreshCw size={14} />
              <span>Reset View</span>
            </button>
          </div>
        </div>
      </div>

      {/* Full-Bleed Box-Free Native WebGL 3D Stage */}
      <div style={{ width: "100%", position: "relative" }}>
        <Scene3DWorkstation
          modelId={mode}
          autoRotate={autoRotate}
          wireframe={wireframe}
          resetSignal={resetSignal}
        />
      </div>

      <div
        className="twj-container"
        style={{
          paddingTop: "14px",
          borderTop: "1px solid var(--line)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "12px",
          fontFamily: "var(--font-mono)",
          fontSize: "11.5px",
          color: "var(--ink-muted)",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        <span>Drag 360° · Scroll to Zoom · Native Three.js PBR</span>
        <span>Database · Blockchain · Server · AI Rig</span>
      </div>
    </section>
  );
}

function toolBtnStyle(active: boolean): React.CSSProperties {
  return {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    minHeight: "38px",
    padding: "6px 14px",
    borderRadius: "999px",
    border: active ? "1px solid var(--accent)" : "1px solid var(--line)",
    background: active ? "rgba(0, 194, 255, 0.14)" : "transparent",
    color: "var(--ink)",
    fontSize: "12.5px",
    fontWeight: 600,
    cursor: "pointer",
  };
}
