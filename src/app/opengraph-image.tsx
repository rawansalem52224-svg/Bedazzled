import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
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
          background: "#fff8f0",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 40,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#e8583f",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 24,
                height: 24,
                background: "#fff8f0",
                clipPath:
                  "polygon(50% 0%, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0% 50%, 39% 39%)",
              }}
            />
          </div>
          <div
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: "#3a2b3d",
              letterSpacing: "-0.01em",
            }}
          >
            Bedazzled Youth
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 64,
            fontWeight: 700,
            color: "#3a2b3d",
            lineHeight: 1.1,
            maxWidth: 900,
            letterSpacing: "-0.02em",
          }}
        >
          <div>Handcrafted art donations</div>
          <div>and community advocacy.</div>
        </div>

        <div
          style={{
            marginTop: 32,
            fontSize: 24,
            color: "#7c6b76",
            maxWidth: 760,
          }}
        >
          Raising visibility for humanitarian and civil rights causes.
        </div>

        <div
          style={{
            display: "flex",
            gap: 10,
            marginTop: 48,
          }}
        >
          <div style={{ width: 48, height: 8, borderRadius: 4, background: "#e8583f" }} />
          <div style={{ width: 48, height: 8, borderRadius: 4, background: "#d6537e" }} />
          <div style={{ width: 48, height: 8, borderRadius: 4, background: "#3e6fa8" }} />
          <div style={{ width: 48, height: 8, borderRadius: 4, background: "#f5c451" }} />
        </div>
      </div>
    ),
    { ...size }
  );
}
