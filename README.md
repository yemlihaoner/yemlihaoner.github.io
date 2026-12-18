# Yemliha Öner — Portfolio

Personal portfolio website of **Ahmet Yemliha Öner** (Software Engineer · IoT Security & Distributed Systems · M.Sc. Informatics, TUM).

Built as a fast, zero-backend static site with **Vite, React, TypeScript, and Tailwind CSS** — designed to run effortlessly on **low-power VPSs via Docker** (~5–10 MB RAM at runtime) and deploy automatically to **GitHub Pages**.

## Features

- **Interactive Career & Academic Gantt (2016–2026)** — SVG swimlane timeline across Research, Industry, Education, and STEM Leadership, linked to expandable experience cards.
- **Quantified Impact Strip** — Clickable radial gauges highlighting measurable outcomes from BSH, Huawei, and GMC Teknoloji.
- **Filterable Projects & Custom SVG Visuals** — Including an animated LEO satellite Geographic Checkpoint Routing (GCR) diagram, PKI verification flow, Biocentral Bayesian optimization, HMS SDK suite, GMC's 4 apps, and ITU's Undeniable Logging Protocol.
- **Skills Radar & Experience Explorer** — Six-axis SVG radar chart paired with clickable technology pills that reveal connected organizations and projects.
- **Personal Analog Photography Gallery** — Optimized, EXIF-stripped WebP photographs in a contact-sheet grid with a keyboard-navigable lightbox (`←`, `→`, `Esc`).
- **Darkroom & Warm Paper Themes** — Defaults to a dark slate/amber theme with a persistent light-mode toggle.
- **Zero-Backend Contact Form** — Opens a pre-filled `mailto:` draft with one-click email copy; no tracking or third-party form services.

## Local Development

```bash
npm install
npm run dev
```

Build and type-check for production:

```bash
npm run typecheck
npm run build
npm run preview
```

## Deploy with Docker (Low-Power VPS)

The multi-stage `Dockerfile` compiles the static bundle with `node:22-alpine` and serves it from `nginxinc/nginx-unprivileged:1.27-alpine` with:

- Non-root execution and read-only root filesystem
- 64 MB memory limit (typically uses < 10 MB RAM)
- Gzip compression and immutable asset caching
- Security headers (CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`)
- Built-in `/healthz` endpoint

```bash
cp .env.example .env   # optional: customize PORT (default 8080)
docker compose up -d --build
```

Check health:

```bash
curl http://localhost:8080/healthz
```

> The container binds to `127.0.0.1:8080` by default; put a reverse proxy (Caddy, Traefik, or Nginx) or tunnel in front of it for HTTPS.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy-pages.yml` automatically builds and deploys the site on pushes to `main` (or via manual `workflow_dispatch`), configuring the base path automatically through `actions/configure-pages`.

## Updating Content

- **Profile, timeline, projects, skills, photos metadata:** edit `src/data/portfolio.ts`.
- **CV PDF:** replace `public/cv/YemlihaOenerCV_EN.pdf` (accessible at `/cv/` and `/cv/YemlihaOenerCV_EN.pdf`).
- **Photos:** place EXIF-stripped WebP files in `public/photos/`.
