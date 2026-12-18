import { readFile } from "node:fs/promises";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { PROFILE, type Project } from "@/data/site";
import {
  getPreviewImage,
  getPreviewContent,
  getHeadingSize,
} from "./preview-data";

export async function preview(p?: Project) {
  const font = await readFile("scripts/Manrope-SemiBold.ttf");
  const { src: asset, photo } = getPreviewImage(p);
  const { heading, topic } = getPreviewContent(p);
  const fontSize = getHeadingSize(heading, photo);
  const { data: image, info } = await sharp("public" + asset)
    .resize(photo ? 478 : 320, photo ? 460 : 320, { fit: "inside" })
    .png()
    .toBuffer({ resolveWithObject: true });
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        background: "linear-gradient(120deg, #123958, #08151f 75%)",
        color: "#f2f7ff",
        padding: 64,
        fontFamily: "Manrope",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          height: 485,
          width: photo ? 565 : 680,
        }}
      >
        <div style={{ display: "flex", fontSize: 34, color: "#77d9ff" }}>
          {PROFILE.site}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize,
              letterSpacing: "-0.035em",
              lineHeight: 1.13,
            }}
          >
            {heading}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 32,
              color: "#b3c5d6",
              marginTop: 24,
            }}
          >
            {topic}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#b3c5d6" }}>
          {p ? PROFILE.name : "React  ·  Next.js  ·  TypeScript  ·  Rust"}
        </div>
      </div>
      <img
        width={info.width}
        height={info.height}
        src={"data:image/png;base64," + image.toString("base64")}
        style={{
          borderRadius: photo ? 20 : p ? 30 : 160,
          marginRight: photo ? 0 : 38,
        }}
        alt=""
      />
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [{ name: "Manrope", data: font, weight: 600 }],
    },
  );
}
