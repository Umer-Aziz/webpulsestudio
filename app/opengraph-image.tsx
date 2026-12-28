import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Webpulse Studio — UK-based Web Design & AI Agency Serving Worldwide";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0a",
          padding: "60px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Blue glow top-left */}
        <div
          style={{
            position: "absolute",
            top: -120,
            left: -120,
            width: 600,
            height: 600,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(130,120,246,0.35), transparent 65%)",
          }}
        />
        {/* Cyan glow right */}
        <div
          style={{
            position: "absolute",
            top: -80,
            right: -80,
            width: 480,
            height: 480,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(37,20,198,0.22), transparent 65%)",
          }}
        />
        {/* Bottom glow */}
        <div
          style={{
            position: "absolute",
            bottom: -100,
            left: "35%",
            width: 400,
            height: 400,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(130,120,246,0.15), transparent 65%)",
          }}
        />

        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 36,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "#8278f6",
              boxShadow: "0 0 20px rgba(130,120,246,0.8)",
            }}
          />
          <span
            style={{
              fontSize: 32,
              fontWeight: 900,
              color: "#ffffff",
              letterSpacing: "-0.02em",
            }}
          >
            WebPulse Studio
          </span>
          <div
            style={{
              padding: "3px 10px",
              borderRadius: 20,
              border: "1px solid rgba(176,181,255,0.35)",
              background: "rgba(130,120,246,0.12)",
              fontSize: 11,
              fontWeight: 700,
              color: "#c9bffe",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
            }}
          >
            UK-based
          </div>
        </div>

        {/* Main headline */}
        <div
          style={{
            fontSize: 56,
            fontWeight: 900,
            color: "#ffffff",
            textAlign: "center",
            lineHeight: 1.1,
            marginBottom: 16,
          }}
        >
          Web Design & AI Automation
        </div>
        <div
          style={{
            fontSize: 56,
            fontWeight: 900,
            textAlign: "center",
            lineHeight: 1.1,
            marginBottom: 28,
            color: "#8278f6",
          }}
        >
          Serving Businesses Worldwide
        </div>

        {/* Subtext */}
        <div
          style={{
            fontSize: 22,
            color: "rgba(255,255,255,0.55)",
            textAlign: "center",
            maxWidth: 680,
            marginBottom: 44,
            lineHeight: 1.5,
          }}
        >
          High-performing websites and intelligent automation for ambitious businesses.
          No templates. No faff. Just results.
        </div>

        {/* Stats strip */}
        <div
          style={{
            display: "flex",
            gap: 0,
            padding: "0",
            background: "rgba(255,255,255,0.05)",
            borderRadius: 16,
            border: "1px solid rgba(255,255,255,0.1)",
            overflow: "hidden",
          }}
        >
          {[
            { value: "£499", label: "Websites From" },
            { value: "Worldwide", label: "Service Reach" },
            { value: "2–4 Weeks", label: "Typical Delivery" },
          ].map((stat, i) => (
            <div
              key={stat.label}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "16px 36px",
                borderRight:
                  i < 2 ? "1px solid rgba(255,255,255,0.08)" : "none",
              }}
            >
              <span
                style={{
                  fontSize: 26,
                  fontWeight: 900,
                  color: "#8278f6",
                  lineHeight: 1,
                }}
              >
                {stat.value}
              </span>
              <span
                style={{
                  fontSize: 13,
                  color: "rgba(255,255,255,0.45)",
                  marginTop: 4,
                  fontWeight: 600,
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Domain watermark */}
        <div
          style={{
            position: "absolute",
            bottom: 36,
            right: 56,
            fontSize: 15,
            color: "rgba(255,255,255,0.25)",
            fontWeight: 600,
          }}
        >
          webpulsestudio.co.uk
        </div>
      </div>
    ),
    { ...size }
  );
}
