import fs from "node:fs";
import path from "node:path";
import { getDoc } from "@/app/lib/docs";
import { withBasePath } from "@/app/lib/basePath";
import DocChrome from "@/app/components/DocChrome";
import DocScript from "@/app/components/DocScript";
import "./electrical.css";

export const metadata = { title: "Electrical SLD & Workmanship Review" + " — 15 Jalan Merlimau" };

export default function ElectricalPage() {
  const html = withBasePath(fs.readFileSync(path.join(process.cwd(), "app", "(docs)", "electrical", "content.html"), "utf8"));
  const js = fs.readFileSync(path.join(process.cwd(), "app", "(docs)", "electrical", "script.js"), "utf8");
  return (
    <DocChrome slug="electrical">
      <div className="doc-electrical" dangerouslySetInnerHTML={{ __html: html }} />
      <DocScript js={js} />
    </DocChrome>
  );
}
