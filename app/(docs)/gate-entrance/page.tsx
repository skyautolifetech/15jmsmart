import fs from "node:fs";
import path from "node:path";
import { getDoc } from "@/app/lib/docs";
import { withBasePath } from "@/app/lib/basePath";
import DocChrome from "@/app/components/DocChrome";
import "./gate-entrance.css";

export const metadata = { title: "Smart Gate & Entrance Proposal" + " — 15 Jalan Merlimau" };

export default function GateEntrancePage() {
  const html = withBasePath(fs.readFileSync(path.join(process.cwd(), "app", "(docs)", "gate-entrance", "content.html"), "utf8"));
  return (
    <DocChrome slug="gate-entrance">
      <div className="doc-gate-entrance" dangerouslySetInnerHTML={{ __html: html }} />
    </DocChrome>
  );
}
