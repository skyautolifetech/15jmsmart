import fs from "node:fs";
import path from "node:path";
import DocChrome from "@/app/components/DocChrome";
import { withBasePath } from "@/app/lib/basePath";
import "./wiring.css";

export const metadata = {
  title: "Future-Proof Home Wiring & Cabling Infrastructure — 15 Jalan Merlimau",
  description:
    "A complete guide to the wiring and cabling infrastructure of a luxury, future-proof home — data, fibre, AV, control, lighting, security, power and pathways.",
};

export default function WiringPage() {
  const html = withBasePath(
    fs.readFileSync(path.join(process.cwd(), "app", "wiring", "content.html"), "utf8"),
  );
  return (
    <DocChrome slug="wiring">
      <div className="doc-wiring" dangerouslySetInnerHTML={{ __html: html }} />
    </DocChrome>
  );
}
