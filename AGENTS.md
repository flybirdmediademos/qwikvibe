# AGENTS.md — Permanent Rules for AI Assistants on Qwikvibe

These rules apply to every AI assistant working on this repository. Follow them strictly without exception.

## 1. Git & Deployment Workflow
- **Deploy only via Git:** `dev` branch = staging, `main` branch = live (`https://qwikvibe.flybirdmedia.store`).
- **All day-to-day work happens on `dev`.** Never commit directly to `main` unless merging reviewed staging work.
- **Never use FTP or SFTP** and never touch any live server directly.

## 2. Secrets, Databases & Customer Data
- **Never commit secrets** (`.env`, API keys, passwords, tokens, `config.php`, `.vscode/sftp.json`).
- **Never commit raw databases or SQL dumps** (`*.db`, `*.sqlite*`, `*.sql`), except versioned files inside `database/migrations/` and `database/seed.sql`.
- **Never commit customer uploads** (`uploads/`, `customer/`, `customers/`).

## 3. SEO Standards (Mandatory for Every New Page)
Every new page must include:
- Unique `<title>` and `<meta name="description">`.
- `<link rel="canonical">` pointing to the absolute live URL (`https://qwikvibe.flybirdmedia.store/...`).
- Open Graph (`og:*`) and Twitter (`twitter:*`) tags.
- Exactly **one `<h1>`** per page.
- Descriptive `alt` attributes on every `<img>`, plus explicit `width`, `height`, and `loading="lazy"` (for below-the-fold images).
- Appropriate JSON-LD structured data (`LocalBusiness`/`Organization`, `Product`, `BreadcrumbList`, `FAQPage` via `/assets/js/seo-schema.js`).
- Add every new public URL to `sitemap.xml` with an updated `<lastmod>` date.
- Start new static pages from `/includes/seo-head-template.html`.

## 4. URLs & Redirects
- **Never change or remove an existing URL without adding a `301` redirect** in `_redirects` (Cloudflare) and `.htaccess` (Apache).

## 5. Staging & Tracking Isolation
- **Staging must NEVER be indexed:** Keep `X-Robots-Tag: noindex, nofollow` active for `*.pages.dev` in `_headers` and for non-live hosts in `.htaccess`. Never use `robots.txt` `Disallow` to hide staging.
- **Tracking loads ONLY in production (`qwikvibe.flybirdmedia.store`):** Keep GTM and `dataLayer` events gated by hostname and non-empty `gtmId` in `/assets/js/tracking.js`. Never fire tracking on `localhost` or staging URLs.

## 6. Database Changes
- If a database is introduced later, put every schema change in a new numbered file inside `database/migrations/` (e.g. `001_initial.sql`, `002_add_column.sql`). Never edit old already-applied migrations.

## 7. Media & Performance
- **Images:** Convert and compress new images to **WebP** and keep them under **~200 KB** whenever possible.
