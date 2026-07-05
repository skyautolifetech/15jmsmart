import fs from "node:fs";
import path from "node:path";
import { withBasePath } from "@/app/lib/basePath";
import DocChrome from "@/app/components/DocChrome";
import "./lighting-schedule.css";

export const metadata = { title: "Lighting Schedule & Fixture Count — 15 Jalan Merlimau" };

export default function LightingSchedulePage() {
  const html = withBasePath(
    fs.readFileSync(
      path.join(process.cwd(), "app", "(docs)", "lighting-schedule", "content.html"),
      "utf8",
    ),
  );
  return (
    <DocChrome slug="lighting-schedule">
      <div className="doc-lighting-schedule" dangerouslySetInnerHTML={{ __html: html }} />
    </DocChrome>
  );
}
