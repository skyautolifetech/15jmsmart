import fs from "node:fs";
import path from "node:path";
import { withBasePath } from "@/app/lib/basePath";
import DocChrome from "@/app/components/DocChrome";
import "./lighting-proposal.css";

export const metadata = { title: "Comprehensive Lighting Design Proposal" + " — 15 Jalan Merlimau" };

export default function LightingProposalPage() {
  const html = withBasePath(
    fs.readFileSync(path.join(process.cwd(), "app", "(docs)", "lighting-proposal", "content.html"), "utf8"),
  );
  return (
    <DocChrome slug="lighting-proposal">
      <div className="doc-lighting-proposal" dangerouslySetInnerHTML={{ __html: html }} />
    </DocChrome>
  );
}
