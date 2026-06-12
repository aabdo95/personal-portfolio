import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

// Dynamically generated Open Graph image (1200x630) matching the site aesthetic.
export const runtime = "edge";
export const alt = "Abdelrahman Ahmed — AI/ML Engineer & Quant-in-training";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#0a0a0f",
          backgroundImage:
            "radial-gradient(1000px circle at 20% 10%, rgba(139,92,246,0.28), transparent 50%), radial-gradient(900px circle at 90% 90%, rgba(34,211,238,0.22), transparent 50%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            color: "#a78bfa",
            fontSize: 26,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          <div style={{ width: 40, height: 3, background: "linear-gradient(90deg,#8b5cf6,#22d3ee)" }} />
          Abu Dhabi · UAE
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 24,
            fontSize: 104,
            fontWeight: 800,
            color: "#fff",
            lineHeight: 1.0,
            letterSpacing: -3,
          }}
        >
          <span>Abdelrahman</span>
          <span
            style={{
              background: "linear-gradient(110deg,#a78bfa,#22d3ee)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Ahmed
          </span>
        </div>

        <div style={{ marginTop: 36, fontSize: 36, color: "#a1a1b5" }}>
          {profile.positioning}
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 70,
            left: 80,
            display: "flex",
            gap: 28,
            fontSize: 24,
            color: "#6b6b80",
          }}
        >
          <span>github.com/aabdo95</span>
          <span style={{ color: "#22d3ee" }}>·</span>
          <span>University of Leeds · CS</span>
        </div>
      </div>
    ),
    size,
  );
}
