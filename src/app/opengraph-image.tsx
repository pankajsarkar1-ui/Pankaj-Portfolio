import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

/**
 * The share card: what LinkedIn, WhatsApp and Slack show when the site is
 * pasted. Rendered once at build time in the site's own type (Satoshi throughout), from the portrait card the hero deck already uses.
 */
export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const file = (p: string) => readFile(join(process.cwd(), p));

export default async function OpenGraphImage() {
  const [satoshiBold, satoshi, satoshiMedium, portrait] = await Promise.all([
    file("src/app/_og/Satoshi-Bold.otf"),
    file("src/app/_og/Satoshi-Regular.otf"),
    file("src/app/_og/Satoshi-Medium.otf"),
    file("public/assets/hero/portrait.png"),
  ]);
  const src = `data:image/png;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#f3f3f1", padding: 40 }}>
        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            justifyContent: "space-between",
            background: "#ffffff",
            border: "2px solid #e6e6e6",
            borderRadius: 36,
            padding: "0 64px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", fontFamily: "Satoshi" }}>
            <div style={{ fontSize: 28, fontWeight: 500, color: "#7a7a7a" }}>{site.greeting}</div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginTop: 14,
                fontWeight: 700,
                fontSize: 66,
                lineHeight: 1.02,
                letterSpacing: -2,
                color: "#111111",
              }}
            >
              <span>Senior Product</span>
              <span>Designer at Delhivery</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", marginTop: 28, fontSize: 28, lineHeight: 1.4, color: "#555555" }}>
              <span>Order tracking for 3M+ shipments a day.</span>
              <span>MDes, IIT Delhi.</span>
            </div>
            <div style={{ marginTop: 44, fontSize: 26, fontWeight: 500, color: "#4354ee" }}>sarkarpankaj.com</div>
          </div>
          <div style={{ display: "flex", width: 320, height: 400, flexShrink: 0, marginLeft: 40, borderRadius: 28, overflow: "hidden", background: "#ececec" }}>
            <img src={src} width={320} height={400} alt="" style={{ objectFit: "cover" }} />
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Satoshi", data: satoshiBold, weight: 700, style: "normal" },
        { name: "Satoshi", data: satoshi, weight: 400, style: "normal" },
        { name: "Satoshi", data: satoshiMedium, weight: 500, style: "normal" },
      ],
    },
  );
}
