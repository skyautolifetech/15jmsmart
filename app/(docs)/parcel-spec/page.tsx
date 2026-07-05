import fs from "node:fs";
import path from "node:path";
import { getDoc } from "@/app/lib/docs";
import { withBasePath } from "@/app/lib/basePath";
import DocChrome from "@/app/components/DocChrome";
import DocScript from "@/app/components/DocScript";
import "./parcel-spec.css";

export const metadata = { title: "Parcel System — Technical Specification" + " — 15 Jalan Merlimau" };

export default function ParcelSpecPage() {
  const html = withBasePath(fs.readFileSync(path.join(process.cwd(), "app", "(docs)", "parcel-spec", "content.html"), "utf8"));
  const js = fs.readFileSync(path.join(process.cwd(), "app", "(docs)", "parcel-spec", "script.js"), "utf8");
  return (
    <DocChrome slug="parcel-spec">
      <div className="doc-parcel-spec" dangerouslySetInnerHTML={{ __html: html }} />
      <DocScript js={js} />
    </DocChrome>
  );
}
