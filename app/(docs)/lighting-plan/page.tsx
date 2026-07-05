import fs from "node:fs";
import path from "node:path";
import { withBasePath } from "@/app/lib/basePath";
import DocChrome from "@/app/components/DocChrome";
import "./lighting-plan.css";

export const metadata = { title: "Comprehensive Lighting Planning — Scope & Fee" + " — 15 Jalan Merlimau" };

export default function LightingPlanPage() {
  const html = withBasePath(
    fs.readFileSync(path.join(process.cwd(), "app", "(docs)", "lighting-plan", "content.html"), "utf8"),
  );
  return (
    <DocChrome slug="lighting-plan">
      <div className="doc-lighting-plan" dangerouslySetInnerHTML={{ __html: html }} />
    </DocChrome>
  );
}
