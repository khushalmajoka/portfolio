import { ImageResponse } from "next/og";
import { site } from "@/content/data";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 90,
          background: "#0d0d0d",
          color: "#f2f2f2",
        }}
      >
        <div style={{ fontSize: 84 }}>{site.name}</div>
        <div style={{ fontSize: 44, marginTop: 16, color: "#93b4ff" }}>{site.role}</div>
        <div style={{ fontSize: 30, marginTop: 40, color: "#a8a8a8" }}>Spring Boot · Microservices · REST APIs</div>
        <div style={{ fontSize: 26, marginTop: 16, color: "#a8a8a8" }}>{site.location}</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
