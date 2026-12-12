# Møn Mafia

Guild landing page for **mønmafia.dk**.

## Stack
- Vite
- Three.js (extruded 3D title, camera intro, ember particles)
- Cloudflare Workers Static Assets

## Local development
```bash
npm install
npm run dev
```

## Build and deploy
```bash
npm run build
npx wrangler deploy
```

In Cloudflare Workers Builds, connect this repository and use:
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

The first release intentionally contains only the guild landing page and navigation entry points. Recruitment, raid information, SoftReserve and tactics pages will be added in later iterations.
