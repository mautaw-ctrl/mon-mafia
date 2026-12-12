# Møn Mafia

Guild landing page for **mønmafia.dk**.

## Stack
- Vite
- Three.js (extruded 3D title, cinematic camera intro, ember particles)
- Cloudflare Workers Static Assets

## Local development
Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Deploy to Cloudflare Workers
Connect this GitHub repository to **Workers Builds** in Cloudflare.

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Root directory: `/`
- Production branch: `main`

The repository includes `wrangler.jsonc`. It configures the Worker and serves the Vite `dist/` directory as static assets.

Cloudflare will need permission to access this GitHub repository. No API token should be committed to this repository.

## Current scope
The first release is the Møn Mafia landing page. Recruitment, raid information, SoftReserve and boss tactics are planned as subsequent pages. The old WoW Forever website is not modified by this project.
