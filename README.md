# Yemliha Öner — Portfolio

Personal portfolio website of **Ahmet Yemliha Öner** (Software Engineer · IoT Security & Distributed Systems · M.Sc. Informatics, TUM).

Built as a fast, zero-backend static site with **Vite, React, TypeScript, and Tailwind CSS** — designed to run effortlessly on **low-power VPSs via Docker** (~5–10 MB RAM at runtime) and deploy automatically to **GitHub Pages** (`<username>.github.io` or a project subpath).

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

> Put Caddy, Traefik, or Nginx in front of port `8080` on your VPS for automatic HTTPS.

## Deploy to GitHub Pages

The included workflow (`.github/workflows/deploy-pages.yml`) automatically detects whether the repository is served at the root (`<username>.github.io`) or a subpath (`<username>.github.io/<repo>/`) via `actions/configure-pages`.

1. Push this repository to GitHub (e.g. as `yemlihaoner/yemlihaoner.github.io` or `yemlihaoner/portfolio`).
2. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main` (or trigger the workflow manually from the **Actions** tab).

## Updating Content

- **Profile, timeline, projects, skills, photos metadata:** edit `src/data/portfolio.ts`.
- **CV PDF:** replace `public/cv/YemlihaOenerCV_EN.pdf` (accessible at `/cv/` and `/cv/YemlihaOenerCV_EN.pdf`). Note: before pushing to a public repo, verify you're comfortable sharing any contact details or signature inside the PDF.
- **Photos:** place EXIF-stripped WebP files in `public/photos/`.
