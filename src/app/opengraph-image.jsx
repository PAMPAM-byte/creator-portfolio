import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const portrait = await readFile(
    join(process.cwd(), "public/images/og-portrait.jpg"),
    "base64",
  );

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          background: "#FBFCFD",
          color: "#16181C",
        }}
      >
        <div
          style={{
            width: 730,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 56px 64px 72px",
          }}
        >
          <div style={{ display: "flex", color: "#5C6570", fontSize: 26 }}>
            {site.location}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 88, lineHeight: 1 }}>
              {site.displayName}
            </div>
            <div style={{ fontSize: 34, marginTop: 28 }}>{site.role}</div>
          </div>
          <div style={{ display: "flex", color: "#5C6570", fontSize: 26 }}>
            {site.availability[0]}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/jpeg;base64,${portrait}`}
          alt=""
          width={470}
          height={630}
          style={{ objectFit: "cover" }}
        />
      </div>
    ),
    { ...size },
  );
}
