/** @type {import('next').NextConfig} */

// Static export for GitHub Pages. The site is served from a project subpath
// (https://skytechnext.github.io/15jmsmart/), so basePath/assetPrefix come from
// NEXT_PUBLIC_BASE_PATH — set to "/15jmsmart" by the Pages workflow, empty
// locally so `npm run dev` / `npm run build` work at the root.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  reactStrictMode: true,
  eslint: { ignoreDuringBuilds: true },
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  images: { unoptimized: true },
};

export default nextConfig;
