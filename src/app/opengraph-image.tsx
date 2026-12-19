import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "大漆人生 URUSHI LIFE · 中国传统漆器工艺研究";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [serif, cjk] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/BodoniModa-subset.ttf")),
    readFile(join(process.cwd(), "src/assets/ZCOOLXiaoWei-subset.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#0A0A09",
          color: "#F6F6F4",
          fontFamily: "Noto Serif SC",
        }}
      >
        {/* warm sidelight glow */}
        <div
          style={{
            position: "absolute",
            right: -160,
            top: 120,
            width: 760,
            height: 420,
            display: "flex",
            background:
              "radial-gradient(ellipse at center, rgba(232,215,184,0.20) 0%, rgba(184,149,106,0.08) 42%, rgba(10,10,9,0) 72%)",
            transform: "rotate(-18deg)",
          }}
        />
        {/* hairline frame */}
        <div
          style={{
            position: "absolute",
            left: 36,
            top: 36,
            right: 36,
            bottom: 36,
            display: "flex",
            border: "1px solid rgba(232,215,184,0.32)",
          }}
        />
        {/* corner registration marks */}
        {[
          { left: 36, top: 36 },
          { right: 36, top: 36 },
          { left: 36, bottom: 36 },
          { right: 36, bottom: 36 },
        ].map((pos, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              ...pos,
              width: 14,
              height: 14,
              display: "flex",
              background: "#B83B28",
              transform: "translate(" + (("left" in pos) ? "-7px" : "7px") + "," + (("top" in pos) ? "-7px" : "7px") + ")",
            }}
          />
        ))}

        <div
          style={{
            position: "absolute",
            left: 96,
            top: 84,
            right: 96,
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            letterSpacing: 6,
            color: "rgba(232,215,184,0.78)",
          }}
        >
          <span>VOL. 01 · CHINESE LACQUER JOURNAL</span>
          <span>BY IVAN</span>
        </div>

        <div
          style={{
            position: "absolute",
            left: 96,
            top: 176,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 26 }}>
            <div style={{ width: 16, height: 16, background: "#B83B28", display: "flex" }} />
            <span style={{ fontSize: 22, letterSpacing: 7, color: "#E8D7B8" }}>LACQUER ARCHIVE · 15 ESSAYS</span>
          </div>
          <div style={{ display: "flex", fontSize: 150, lineHeight: 1.05, letterSpacing: 14, color: "#F6F6F4" }}>
            大漆人生
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "Bodoni Moda",
              fontSize: 104,
              lineHeight: 1.05,
              letterSpacing: 10,
              color: "#E8D7B8",
              marginTop: 6,
            }}
          >
            URUSHI LIFE
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 96,
            bottom: 78,
            right: 96,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid rgba(232,215,184,0.22)",
            paddingTop: 22,
          }}
        >
          <span style={{ fontSize: 24, color: "rgba(246,246,244,0.72)", letterSpacing: 2 }}>
            在斜射的侧光里，端详中国传统大漆的胎骨、层叠与幽光
          </span>
          <span style={{ fontSize: 20, letterSpacing: 4, color: "rgba(232,215,184,0.7)" }}>CRAFT NOTES</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Bodoni Moda", data: serif, style: "normal", weight: 400 },
        { name: "Noto Serif SC", data: cjk, style: "normal", weight: 700 },
      ],
    }
  );
}
