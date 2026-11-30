# Qwikvibe Website

Static storefront & admin frontend for **Qwikvibe** (Monkfruit-Infused Whey Protein Oats), set up with the Fly Bird Media SEO, staging-protection, and Git deployment foundation.

- **Repository:** `https://github.com/flybirdmediademos/qwikvibe.git`
- **Live Domain:** `https://qwikvibe.flybirdmedia.store`
- **Backend API:** `https://api.qwikvibe.com/api`

---

## Project Structure

- `index.html`, `products/`, `combos/`, `about/`, `why-qwikvibe/`, `contact/`, `login/`, `signup/`, `forgot-password/`, `checkout/` — Storefront pages (Next.js static export + `_next/`)
- `admin/` — React Admin SPA (hash-routed under `/admin/`)
- `404.html` — Custom 404 page
- `robots.txt` & `sitemap.xml` — Live search & AI crawler configuration
- `manifest.webmanifest` — Web app manifest
- `_headers` & `_redirects` — Cloudflare Pages headers (staging `noindex`) & 301 redirect rules
- `.htaccess` — Apache rewrite rules, custom 404, and non-live host `noindex` headers
- `assets/js/tracking.js` — Production-only GTM loader & `dataLayer` event helper (`qwikvibeTrack`)
- `assets/js/seo-schema.js` & `includes/seo-head-template.html` — Reusable SEO & JSON-LD templates
- `.env.example` — Environment template (copy to `.env`; never commit `.env`)
- `AGENTS.md` — Permanent rules for AI assistants

---

## How to Run Locally (Windows)

Because this is a static site, serve the root folder with any local static server (do not open `.html` via `file://`, as root-relative paths like `/_next/...` require HTTP):

### Option 1: Using Node.js
```powershell
npx serve .
```

### Option 2: Using Python
```powershell
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser. On `localhost`, tracking/GTM is automatically disabled and `noindex` is enforced.

---

## How Deployment Works

- **Git-only deployment (never use FTP):**
  - `dev` branch → **Staging / Preview** (`noindex, nofollow` enforced automatically on `*.pages.dev` and non-live hosts; tracking disabled)
  - `main` branch → **Live Production** (`https://qwikvibe.flybirdmedia.store`)
- Connect the GitHub repository (`flybirdmediademos/qwikvibe`) to **Cloudflare Pages** (with no build command needed — build output directory `.`) or Git-based hosting:
  - Production branch: `main`
  - Preview branch: `dev`
