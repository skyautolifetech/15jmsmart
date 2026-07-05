# 15 Jalan Merlimau — Smart Home Architecture (AutoLifeTech)

Next.js (App Router) static site for the 15 Jalan Merlimau smart-home programme,
published by AutoLifeTech (Smart Home Architect). See `README.md` for architecture,
page list, and deployment.

## Working preferences

- **Always end each response with the relevant links** (GitHub branch, latest commit,
  build/CI run, and the live URL).
- **Always deploy.** Changes must end up live. GitHub Pages builds from `main`
  (see `.github/workflows/pages.yml`) — commit and push to `main` after completing any
  change. Verify with `NEXT_PUBLIC_BASE_PATH=/15jmsmart npm run build` before pushing.

## Quick facts

- Repo: `skyautolifetech/15jmsmart`
- Deploy branch: `main`
- Stack: Next.js 15 + React 19 + TypeScript, static export → GitHub Pages
- Live: https://skyautolifetech.github.io/15jmsmart/ (basePath `/15jmsmart`)
- Start here: `/master-plan` — the architecture blueprint every other page hangs off
- Platform stack: Home Assistant · Yeelight Pro · UniFi · zigbee2mqtt · wired-first · robotics · AI
- Regenerate gallery manifest after adding photos: `npm run gallery`
