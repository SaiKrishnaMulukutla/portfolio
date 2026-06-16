import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name} — ${profile.role}`;

export default function OG() {
  const bg = "#0a0c10";
  const accent = "#5eead4";
  const line = "#222936";
  const muted = "#8b94a6";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: bg,
          padding: 72,
          backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 14, height: 14, borderRadius: 99, background: accent }} />
          <div style={{ color: muted, fontSize: 24, letterSpacing: 4, textTransform: "uppercase" }}>
            backend engineer · systems
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ color: "#e7ebf2", fontSize: 92, fontWeight: 700, lineHeight: 1.05 }}>
            {profile.name}
          </div>
          <div style={{ color: muted, fontSize: 36, marginTop: 16 }}>
            {profile.tagline}
          </div>
        </div>

        <div style={{ display: "flex", gap: 40 }}>
          {[
            ["~12,500 req/s", "geospatial match"],
            ["p99 < 50ms", "under load"],
            ["exactly-once", "event delivery"],
          ].map(([v, l]) => (
            <div key={l} style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ color: accent, fontSize: 36, fontWeight: 700 }}>{v}</div>
              <div style={{ color: muted, fontSize: 22 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
