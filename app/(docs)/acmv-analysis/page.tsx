import fs from "node:fs";
import path from "node:path";
import { getDoc } from "@/app/lib/docs";
import { withBasePath } from "@/app/lib/basePath";
import DocChrome from "@/app/components/DocChrome";
import DocScript from "@/app/components/DocScript";
import "./acmv-analysis.css";

export const metadata = { title: "ACMV Thermal Analysis" + " — 15 Jalan Merlimau" };

export default function AcmvAnalysisPage() {
  const html = withBasePath(fs.readFileSync(path.join(process.cwd(), "app", "(docs)", "acmv-analysis", "content.html"), "utf8"));
  const js = fs.readFileSync(path.join(process.cwd(), "app", "(docs)", "acmv-analysis", "script.js"), "utf8");
  return (
    <DocChrome slug="acmv-analysis">
      <div className="doc-acmv-analysis" dangerouslySetInnerHTML={{ __html: html }} />
      <DocScript js={js} />
    </DocChrome>
  );
}
