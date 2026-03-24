# MyVideoPlayer

Single-page video portfolio built with [Vite](https://vite.dev/) and TypeScript. Videos, posters, and the page background live under `public/` so URLs stay stable at `/video/…`, `/posters/…`, and `/images/…` in local dev, production on Vercel, and after clone from GitHub.

## Prerequisites

- [Node.js](https://nodejs.org/) 18+ (includes `npm`)

## Install

```bash
npm install
```

## Commands

| Command | Description |
|--------|-------------|
| `npm run dev` | Start dev server (default: http://localhost:5173) |
| `npm run build` | Type-check and build production assets to `dist/` |
| `npm run preview` | Serve the `dist/` build locally to verify before deploy |

## Project layout (paths)

- `public/` — copied to the site root on build. Do not reference these with `../` from `src/`; use root paths in code via `import.meta.env.BASE_URL` (see `src/main.ts`).
- `src/` — application code bundled by Vite.
- `dist/` — build output (ignored by git). Upload this only if you deploy a static export without connecting a Git repo.

## Git repository (first time)

Run from the project root after you are happy with the files you want tracked:

```bash
git init
git add .
git status   # review: node_modules and dist should not appear
git commit -m "Initial commit: MyVideoPlayer Vite site"
```

Create an empty repository on GitHub (or another host), then:

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
git push -u origin main
```

Replace the URL with your real remote. If you use SSH, use `git@github.com:YOUR_USER/YOUR_REPO.git` instead.

## Deploy on Vercel

1. Import the Git repository in the [Vercel dashboard](https://vercel.com/) (or use the Vercel CLI).
2. **Framework preset:** Vite (or “Other” with the settings below).
3. **Build command:** `npm run build`
4. **Output directory:** `dist`
5. **Install command:** `npm install` (default)
6. No environment variables are required for this project.

After deploy, open the production URL and confirm in the browser devtools **Network** tab that `/video/sue-vid1.mp4` (and images) load with status 200.

### GitHub Pages (optional)

If you deploy to a **project** site (`https://username.github.io/repo-name/`), set `base` in `vite.config.ts` to `'/repo-name/'` and rebuild so `import.meta.env.BASE_URL` matches. A **user** site (`username.github.io`) can keep `base: '/'`.
