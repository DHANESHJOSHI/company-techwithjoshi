"use client";

import React, { useState } from "react";
import { Calendar, CheckCircle2, MapPin, Users } from "lucide-react";
import PageHero from "@/components/PageHero";
import { EVENTS_DATA } from "@/data/siteData";

export default function EventsPage() {
  const [registeredIds, setRegisteredIds] = useState<string[]>([]);

  const toggleRsvp = (id: string) => {
    setRegisteredIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <main>
      <PageHero
        eyebrow="Events & Summits"
        title="Technology Events & Industry Insights"
        subtitle="Connect with TechWithJoshi engineers, designers, and founders at live workshops, buildathons, and executive roundtables."
      />

      <section style={{ background: "#F8FAFC", color: "#0F172A", padding: "76px 0 96px" }}>
        <div className="twj-container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
            {EVENTS_DATA.map((ev) => {
              const isPast = ev.status === "Past";
              const isRegistered = registeredIds.includes(ev.id);
              return (
                <article
                  key={ev.id}
                  className="news-card"
                  style={{
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div style={{ height: "185px", overflow: "hidden" }}>
                    <img
                      src={ev.image}
                      alt={ev.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    />
                  </div>
                  <div style={{ padding: "26px 28px 30px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "20px" }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "14px" }}>
                      <span
                        style={{
                          fontSize: "11px",
                          fontWeight: 800,
                          letterSpacing: "0.14em",
                          textTransform: "uppercase",
                          padding: "5px 12px",
                          borderRadius: "999px",
                          background: isPast ? "#E2E8F0" : "rgba(2,132,199,0.12)",
                          color: isPast ? "#475569" : "#0284C7",
                        }}
                      >
                        {ev.status} · {ev.category}
                      </span>
                    </div>

                    <h2 style={{ fontFamily: "var(--font-display)", fontSize: "21px", fontWeight: 800, margin: "0 0 12px", lineHeight: 1.3 }}>
                      {ev.title}
                    </h2>

                    <div style={{ display: "grid", gap: "8px", fontSize: "13.5px", color: "#475569", marginBottom: "14px" }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                        <Calendar size={15} color="#0284C7" /> {ev.date}
                      </span>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                        <MapPin size={15} color="#0284C7" /> {ev.location}
                      </span>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                        <Users size={15} color="#0284C7" /> {ev.speakers}
                      </span>
                    </div>

                    <p style={{ fontSize: "14.5px", lineHeight: 1.68, color: "#475569", margin: 0 }}>
                      {ev.description}
                    </p>
                  </div>

                  {!isPast && (
                    <div>
                      {isRegistered ? (
                        <div
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "8px",
                            padding: "10px 16px",
                            borderRadius: "999px",
                            background: "#DCFCE7",
                            color: "#166534",
                            fontWeight: 700,
                            fontSize: "13.5px",
                          }}
                        >
                          <CheckCircle2 size={16} /> Seat Reserved
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => toggleRsvp(ev.id)}
                          style={{
                            padding: "11px 22px",
                            borderRadius: "999px",
                            border: "none",
                            background: "#0F172A",
                            color: "#FFFFFF",
                            fontWeight: 700,
                            fontSize: "13.5px",
                            cursor: "pointer",
                          }}
                        >
                          Reserve Seat
                        </button>
                      )}
                    </div>
                  )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
