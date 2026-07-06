import fs from "node:fs";
import path from "node:path";
import { withBasePath } from "@/app/lib/basePath";
import DocChrome from "@/app/components/DocChrome";
import "./lighting-proposal.css";
import "./lighting-schedule.css";

export const metadata = { title: "Lighting Design Proposal & Schedule" + " — 15 Jalan Merlimau" };

// One combined lighting page: the design proposal first, then the full
// per-floor schedule & fixture count (formerly /lighting-schedule).
export default function LightingProposalPage() {
  const dir = path.join(process.cwd(), "app", "(docs)", "lighting-proposal");
  const proposal = withBasePath(fs.readFileSync(path.join(dir, "content.html"), "utf8"));
  const schedule = withBasePath(fs.readFileSync(path.join(dir, "schedule.html"), "utf8"));
  return (
    <DocChrome slug="lighting-proposal">
      <div className="doc-lighting-proposal" dangerouslySetInnerHTML={{ __html: proposal }} />
      <div className="doc-lighting-schedule" dangerouslySetInnerHTML={{ __html: schedule }} />
    </DocChrome>
  );
}
