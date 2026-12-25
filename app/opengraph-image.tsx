import { ImageResponse } from "next/og";

export const alt =
  "AWANISH-D — Awanish Dohare, Full Stack Developer & Digital Product Strategist in Raipur, Chhattisgarh";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#050505",
          backgroundImage:
            "radial-gradient(circle at 82% 45%, rgba(232, 91, 40, 0.34) 0%, rgba(166, 50, 16, 0.14) 30%, rgba(5, 5, 5, 0) 64%)",
          padding: "72px 84px",
          color: "#EDEDED",
          fontFamily: "sans-serif",
          border: "1px solid rgba(237,237,237,0.12)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 18,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#9E9EA6",
          }}
        >
          <span style={{ color: "#E85B28" }}>RAIPUR, CHHATTISGARH · INDIA</span>
          <span>PORTFOLIO — MMXXVI</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 132,
              fontWeight: 900,
              letterSpacing: "-0.03em",
              lineHeight: 0.92,
              color: "#EDEDED",
              display: "flex",
              alignItems: "baseline",
            }}
          >
            <span>AWANISH</span>
            <span style={{ color: "#E85B28", marginLeft: "-0.12em" }}>-D</span>
          </div>
          <div
            style={{
              fontSize: 34,
              fontWeight: 500,
              color: "#EDEDED",
              letterSpacing: "-0.01em",
            }}
          >
            Full Stack Developer &amp; Digital Product Strategist
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#9E9EA6",
            }}
          >
            From an idea to a complete digital business.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(237,237,237,0.14)",
            paddingTop: "24px",
            fontSize: 18,
            color: "#9E9EA6",
          }}
        >
          <span>Awanish Dohare · Web, Mobile Apps, UI/UX &amp; Strategy</span>
          <span style={{ color: "#E85B28" }}>awanish-d.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
