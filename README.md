# PK Enterprises Group — Corporate Website

Premium corporate website for PK Enterprises Group (Pune) — drywall partition,
gypsum false ceiling, gypsum POP and interior solutions.

## Stack

- React 19 + Vite 8
- Tailwind CSS 4
- Framer Motion
- Lucide React
- React Router 7

## Commands

```bash
npm install        # install dependencies
npm run dev        # dev server (http://localhost:5173)
npm run build      # production build → dist/
npm run preview    # preview production build locally
npm run optimize:images   # re-encode image-originals/*.png → public/images/*.webp
```

## Deployment (Hostinger / Apache shared hosting)

1. Run `npm run build`.
2. Upload the **contents of `dist/`** to `public_html/`.
3. The included `dist/.htaccess` already configures the SPA fallback
   (all routes rewrite to `index.html`) and long-cache headers for assets.
   If hidden files are not uploaded by your FTP client, enable "show hidden
   files" or copy `public/.htaccess` manually after upload.
4. **Before going live:** replace `https://your-domain.com` in
   `public/robots.txt` and `public/sitemap.xml` with the production domain,
   and add `canonical` / `og:url` tags in `index.html` — then rebuild.

## Structure

```
src/
  components/   Navbar, Hero, section blocks, Footer, PageHero, Reveal,
                CtaBand, WhatsAppFloat, WhatsAppIcon
  pages/        Home, About, Services, Projects, Gallery, Contact, NotFound
  data/         company.js, services.js, projects.js, testimonials.js
public/images/  Optimized .webp photography (from the existing live site)
image-originals/ Source PNGs (not deployed)
```

All business content (phone, email, address, services, testimonials, stats)
is sourced from the existing live website — no invented claims.
