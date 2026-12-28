# KAIRO

Persian Dark Liquid Glass personal web app.

- `index.html`: main app (calendar, calculator, games, notes, timer, unit conversion, Kian AI interface).
- `icon.svg`: KAIRO app icon artwork.
- `worker.js`: optional secure Gemini backend for Cloudflare Workers.

## GitHub Pages
Settings → Pages → Deploy from a branch → `main` → `/(root)`.

## Kian AI backend
Deploy `worker.js` as a Cloudflare Worker. Add `GEMINI_API_KEY` as a Worker Secret; never put the key in this repository. Route the Worker to `/api/chat` on the website, or change the frontend fetch URL to your Worker endpoint. The AI interface remains a frontend until this backend is deployed.

Calendar events and notes are stored locally in the browser. Live weather and Telegram integration are not configured yet.