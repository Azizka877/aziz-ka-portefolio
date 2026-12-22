import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Portfolio — Abdul Aziz Ka, Développeur Full-Stack";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
          backgroundColor: "#0a0a0a",
          backgroundImage:
            "radial-gradient(circle at 50% 30%, rgba(59,130,246,0.25) 0%, rgba(10,10,10,0) 55%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            color: "#3b82f6",
            letterSpacing: 6,
            textTransform: "uppercase",
            marginBottom: 24,
          }}
        >
          Développeur Full-Stack
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 84,
            fontWeight: 700,
            color: "#f5f5f5",
          }}
        >
          Abdul Aziz <span style={{ color: "#3b82f6" }}>&nbsp;Ka</span>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 34,
            color: "#a1a1aa",
            marginTop: 28,
          }}
        >
          Next.js · Django · React Native · CI/CD
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 24,
            color: "#3b82f6",
            marginTop: 48,
            border: "2px solid rgba(59,130,246,0.5)",
            borderRadius: 999,
            padding: "10px 28px",
          }}
        >
          aziz-ka-portefolio.vercel.app
        </div>
      </div>
    ),
    size
  );
}