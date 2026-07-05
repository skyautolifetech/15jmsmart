import fs from "node:fs";
import path from "node:path";
import { getDoc } from "@/app/lib/docs";
import { withBasePath } from "@/app/lib/basePath";
import DocChrome from "@/app/components/DocChrome";
import "./stair-lighting.css";

export const metadata = { title: "Stair Lighting Plan" + " — 15 Jalan Merlimau" };

export default function StairLightingPage() {
  const html = withBasePath(fs.readFileSync(path.join(process.cwd(), "app", "(docs)", "stair-lighting", "content.html"), "utf8"));
  return (
    <DocChrome slug="stair-lighting">
      <div className="doc-stair-lighting" dangerouslySetInnerHTML={{ __html: html }} />
    </DocChrome>
  );
}
