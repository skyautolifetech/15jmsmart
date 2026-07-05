import fs from "node:fs";
import path from "node:path";
import { getDoc } from "@/app/lib/docs";
import { withBasePath } from "@/app/lib/basePath";
import DocChrome from "@/app/components/DocChrome";
import "./parcel-final.css";

export const metadata = { title: "Parcel System — Final Plan" + " — 15 Jalan Merlimau" };

export default function ParcelFinalPage() {
  const html = withBasePath(fs.readFileSync(path.join(process.cwd(), "app", "(docs)", "parcel-final", "content.html"), "utf8"));
  return (
    <DocChrome slug="parcel-final">
      <div className="doc-parcel-final" dangerouslySetInnerHTML={{ __html: html }} />
    </DocChrome>
  );
}
