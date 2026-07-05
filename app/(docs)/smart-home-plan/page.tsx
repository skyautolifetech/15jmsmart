import fs from "node:fs";
import path from "node:path";
import { getDoc } from "@/app/lib/docs";
import { withBasePath } from "@/app/lib/basePath";
import DocChrome from "@/app/components/DocChrome";
import "./smart-home-plan.css";

export const metadata = { title: "Smart-Home Device & Scope Plan" + " — 15 Jalan Merlimau" };

export default function SmartHomePlanPage() {
  const html = withBasePath(fs.readFileSync(path.join(process.cwd(), "app", "(docs)", "smart-home-plan", "content.html"), "utf8"));
  return (
    <DocChrome slug="smart-home-plan">
      <div className="doc-smart-home-plan" dangerouslySetInnerHTML={{ __html: html }} />
    </DocChrome>
  );
}
