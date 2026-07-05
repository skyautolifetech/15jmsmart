// Converts each captured static doc (existing_pages/*.html) into a Next.js
// App Router route under app/(docs)/<slug>/.
//
// Strategy: the doc body + its original interactive script are preserved
// verbatim (engineering content fidelity matters), while the doc's CSS is
// scoped under `.doc-<slug>` so 7 different design systems coexist without
// collisions. Asset paths are rewritten to absolute /public paths.
//
// Output per doc:
//   app/(docs)/<slug>/content.html   <- body inner HTML (rewritten)
//   app/(docs)/<slug>/<slug>.css     <- scoped CSS
//   app/(docs)/<slug>/script.js      <- original inline JS (if any)
//   app/(docs)/<slug>/page.tsx       <- route that wires them together

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = join(root, "existing_pages");

// slug -> { file, assetRewrites: [[from, to], ...] }
const docs = [
  { slug: "electrical", file: "electrical_index.html", assetBase: "/electrical/" },
  { slug: "acmv-analysis", file: "acmv-analysis.html" },
  { slug: "stair-lighting", file: "stair-lighting.html" },
  { slug: "gate-entrance", file: "gate-entrance.html" },
  { slug: "parcel-final", file: "parcel-final.html" },
  { slug: "parcel-spec", file: "parcel-spec.html" },
  { slug: "smart-home-plan", file: "smart-home-plan.html" },
];

// --- CSS scoper: prefix every rule selector with `.scope`, mapping
// root/html/body to the scope element itself. Handles @media/@supports
// recursively; leaves @keyframes/@font-face untouched. ---
function scopeCss(css, scope) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, ""); // strip comments
  let out = "";
  let i = 0;
  while (i < css.length) {
    // find next "{" or end
    const brace = css.indexOf("{", i);
    if (brace === -1) {
      out += css.slice(i);
      break;
    }
    const prelude = css.slice(i, brace).trim();
    // find matching close brace
    let depth = 1, j = brace + 1;
    while (j < css.length && depth > 0) {
      if (css[j] === "{") depth++;
      else if (css[j] === "}") depth--;
      j++;
    }
    const inner = css.slice(brace + 1, j - 1);

    if (prelude.startsWith("@")) {
      const at = prelude.split(/\s/)[0].toLowerCase();
      if (at === "@media" || at === "@supports") {
        out += `${prelude}{${scopeCss(inner, scope)}}`;
      } else {
        // @keyframes, @font-face, @page, etc. — leave inner untouched
        out += `${prelude}{${inner}}`;
      }
    } else {
      const scoped = prelude
        .split(",")
        .map((sel) => {
          const s = sel.trim();
          if (!s) return s;
          if (/^(:root|html|body)\b/.test(s)) {
            // map the document root/body to the scope element
            return s.replace(/^(:root|html|body)/, scope);
          }
          return `${scope} ${s}`;
        })
        .join(", ");
      out += `${scoped}{${inner}}`;
    }
    i = j;
  }
  return out;
}

function extract(html, tag) {
  const blocks = [];
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "gi");
  let m;
  while ((m = re.exec(html))) blocks.push(m[1]);
  return blocks;
}

for (const doc of docs) {
  const html = readFileSync(join(srcDir, doc.file), "utf8");

  // CSS
  const css = extract(html, "style").join("\n");
  const scope = `.doc-${doc.slug}`;
  const scopedCss = scopeCss(css, scope);

  // Scripts (skip external src scripts; none here)
  const scripts = extract(html, "script")
    .map((s) => s.trim())
    .filter(Boolean)
    .join("\n\n");

  // Body inner HTML
  let body = (html.match(/<body[^>]*>([\s\S]*?)<\/body>/i) || [, ""])[1];
  // drop any <script> from body (handled separately)
  body = body.replace(/<script[\s\S]*?<\/script>/gi, "");
  // rewrite relative asset paths to absolute /public paths
  body = body.replace(/(src|data-full|href)="(15jmentpic\/[^"]*)"/g, '$1="/$2"');
  if (doc.assetBase) {
    body = body.replace(/(src|data-full)="(assets\/[^"]*)"/g, `$1="${doc.assetBase}$2"`);
  }

  const outDir = join(root, "app", "(docs)", doc.slug);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "content.html"), body.trim() + "\n");
  writeFileSync(join(outDir, `${doc.slug}.css`), scopedCss + "\n");
  if (scripts) writeFileSync(join(outDir, "script.js"), scripts + "\n");

  const camel = doc.slug.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  const page = `import fs from "node:fs";
import path from "node:path";
import { getDoc } from "@/app/lib/docs";
import { withBasePath } from "@/app/lib/basePath";
import DocChrome from "@/app/components/DocChrome";${scripts ? `\nimport DocScript from "@/app/components/DocScript";` : ""}
import "./${doc.slug}.css";

export const metadata = { title: ${JSON.stringify(getDocTitle(doc.slug))} + " — 15 Jalan Merlimau" };

export default function ${camel.charAt(0).toUpperCase() + camel.slice(1)}Page() {
  const html = withBasePath(fs.readFileSync(path.join(process.cwd(), "app", "(docs)", "${doc.slug}", "content.html"), "utf8"));${
    scripts
      ? `\n  const js = fs.readFileSync(path.join(process.cwd(), "app", "(docs)", "${doc.slug}", "script.js"), "utf8");`
      : ""
  }
  return (
    <DocChrome slug="${doc.slug}">
      <div className="doc-${doc.slug}" dangerouslySetInnerHTML={{ __html: html }} />${
        scripts ? `\n      <DocScript js={js} />` : ""
      }
    </DocChrome>
  );
}
`;
  writeFileSync(join(outDir, "page.tsx"), page);
  console.log(`✓ ${doc.slug}  (css ${scopedCss.length}b, body ${body.length}b${scripts ? `, script ${scripts.length}b` : ""})`);
}

function getDocTitle(slug) {
  const map = {
    electrical: "Electrical SLD & Workmanship Review",
    "acmv-analysis": "ACMV Thermal Analysis",
    "stair-lighting": "Stair Lighting Plan",
    "gate-entrance": "Smart Gate & Entrance Proposal",
    "parcel-final": "Parcel System — Final Plan",
    "parcel-spec": "Parcel System — Technical Specification",
    "smart-home-plan": "Smart-Home Device & Scope Plan",
  };
  return map[slug] || slug;
}
