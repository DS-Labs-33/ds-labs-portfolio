import { ImageResponse } from "next/og";

export const alt = "DS Labs | Selective Digital Studio";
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
          backgroundColor: "#000000",
          color: "#ffffff",
          padding: "56px",
          border: "8px solid #ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              border: "3px solid #ffffff",
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: "0.08em",
            }}
          >
            DS LABS
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 20,
              color: "#cccccc",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            SELECTIVE DIGITAL STUDIO
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            We build software that works.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "#cccccc",
              lineHeight: 1.4,
            }}
          >
            AI Systems · Native Desktop (Tauri, Rust, .NET 10) · Full-Stack Web
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #333333",
            paddingTop: "24px",
            fontSize: 22,
            color: "#999999",
          }}
        >
          <div style={{ display: "flex" }}>github.com/DS-Labs-33</div>
          <div style={{ display: "flex" }}>Sahaj Italiya · Divy Viradiya</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
