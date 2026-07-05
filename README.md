# 15 Jalan Merlimau — Smart Home Architecture (AutoLifeTech)

The **AutoLifeTech Smart Home Architect** site for *15 Jalan Merlimau* (a detached dwelling
in Novena, Singapore): the Master Plan for a wired-first, local-first smart home built on
**Home Assistant · Yeelight Pro · UniFi · zigbee2mqtt**, with robotics and an AI concierge —
plus every engineering, design and costing document for the build and an on-site photo gallery.

> Static Next.js (App Router) export, deployed to GitHub Pages from `main`
> (live at **skyautolifetech.github.io/15jmsmart**). Start at `/master-plan`.

## Pages

| Route | What it is |
|-------|-----------|
| `/` | The hub — 7 documents in 3 groups (data-driven from `app/lib/docs.ts`) |
| `/electrical` | Electrical SLD & Workmanship Review (animated leakage gauge, lightbox) |
| `/acmv-analysis` | ACMV Thermal Analysis |
| `/stair-lighting` | Stair Lighting Plan |
| `/gate-entrance` | Smart Gate & Entrance Proposal — with on-site photos |
| `/parcel-final` | Parcel System — Final Plan |
| `/parcel-spec` | Parcel System — Technical Specification |
| `/smart-home-plan` | Smart-Home Device & Scope Plan |
| `/gallery` | **Site Photos** — 156 progress photos, month filters, full-screen viewer |

## How it's structured

```
app/
  layout.tsx              # root layout + metadata
  globals.css             # design tokens + hub + shared chrome
  page.tsx                # the hub (React, data-driven)
  icon.svg                # favicon
  lib/
    docs.ts               # single source of truth for the 7 documents
    photos.json           # generated gallery manifest (dimensions + EXIF dates)
  components/
    TopBar.tsx            # site nav
    Reveal.tsx            # scroll-reveal animation (client)
    DocChrome.tsx         # "back to hub" bar + breadcrumb for doc pages
    DocScript.tsx         # runs a doc's original inline JS after mount (client)
  (docs)/<slug>/
    page.tsx              # the route
    content.html          # the document body (ported verbatim)
    <slug>.css            # the document's CSS, scoped under .doc-<slug>
    script.js             # original interactive JS (electrical, parcel-spec only)
  gallery/
    page.tsx, GalleryClient.tsx, gallery.css
public/
  photos/                 # 71 site photos (from the shared album)
  15jmentpic/             # gate-entrance on-site photos
  electrical/assets/      # SLD scans + workmanship photos
scripts/
  build-gallery.mjs       # regenerates app/lib/photos.json from public/photos
  convert-docs.mjs        # regenerates doc routes from the original HTML (source kept locally)
```

### How the documents were ported

Each of the 7 documents is a self-contained, content-rich engineering deliverable with its own
design system. To preserve the engineering data and interactivity exactly, each document's body
is rendered verbatim and its CSS is **scoped under `.doc-<slug>`** so seven different stylesheets
coexist without collisions. The hub, gallery, navigation, layout and image optimization are
genuine React/Next.js. Any individual document can be progressively rewritten into JSX components
without touching the rest.

## Develop

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build (also the CI check)
```

## Adding site photos

1. Drop `.jpg` files into `public/photos/`.
2. `npm run gallery` — rebuilds `app/lib/photos.json` (reads dimensions + EXIF capture dates,
   groups by month).
3. Commit & push.

Photos are pulled from the project's shared Google Photos album
([link](https://photos.app.goo.gl/QjVkKdWGhHdkYaNb8)); 151 of 156 carried EXIF dates spanning
**Jun 2025 – Jun 2026**, which drive the gallery's month filter.

## Deployment — GitHub Pages

The app is a **static export** deployed to **GitHub Pages** (free for public repos) by
`.github/workflows/pages.yml` on every push to the active branch.

- Served from the project subpath **`/15jmsmart`**, so the workflow builds with
  `NEXT_PUBLIC_BASE_PATH=/15jmsmart` (see `next.config.mjs`). `next/image` is `unoptimized`
  and the base path is applied to images / injected-HTML assets via `app/lib/basePath.ts`.
- The workflow auto-enables Pages (`actions/configure-pages` with `enablement: true`), so no
  manual repo setting is needed — though Pages must be available for the account.
- Live URL: **https://skytechnext.github.io/15jmsmart/**

Build the export locally:

```bash
NEXT_PUBLIC_BASE_PATH=/15jmsmart npm run build   # → out/
npx serve out                                    # or any static server
```

> Vercel was the original target, but its free (Hobby) plan doesn't allow deploying
> organisation-owned repos, so the project moved to GitHub Pages.
