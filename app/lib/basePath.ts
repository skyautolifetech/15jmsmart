// Base path for GitHub Pages (e.g. "/15jmsmart"), empty locally / on a root
// deploy. next/image, next/link and static assets get this prefix applied
// automatically by Next.js — but raw HTML injected via dangerouslySetInnerHTML
// and plain <img> tags do not, so we apply it manually for those.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Prefix absolute asset URLs (src / data-full / href starting with "/") inside
// a raw HTML string. Leaves external URLs (https://…) and #anchors untouched.
export function withBasePath(html: string): string {
  if (!BASE_PATH) return html;
  return html.replace(/(src|data-full|href)="\/(?!\/)/g, `$1="${BASE_PATH}/`);
}

// Prefix a single absolute path (for plain <img src> in the lightboxes).
export function asset(path: string): string {
  if (!BASE_PATH || !path.startsWith("/")) return path;
  return BASE_PATH + path;
}
