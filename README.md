# WORLDBUILDING

Mobile-first studio website built with Next.js App Router, TypeScript, CSS custom properties, and self-hosted `@fontsource` fonts (`Inter`, `Manrope`, and `Archivo Black`).

## Local startup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build and typecheck

```bash
npm run typecheck
npm run build
npm run start
```

## Optional owner configuration

Edit `src/data/site.ts` to configure verified contact details and production URL before publishing. All fields are intentionally empty until supplied by the owner:

- `whatsappNumber` — International digits only (e.g. `919876543210`). Enables the **Open WhatsApp** link on `/contact` and footer.
- `email` — Verified studio email. Enables the **Open email** (`mailto:`) option on `/contact` and footer.
- `phone` — Verified phone number shown in the footer.
- `siteUrl` — Production origin without trailing slash (e.g. `https://example.com`). Enables absolute canonical metadata, `sitemap.xml` URLs, and `robots.txt` sitemap entry.
- `socialLinks` — Array of `{ label, url }` items shown in the footer.

## Routes (14 pages)

- `/` — Eight-section homepage (5-scene hero, concept gallery ribbon, service builder, service index, business problem presets, workflow, FAQ accordion, contact footer)
- `/services` — Complete service index and goal comparison
- `/services/websites` — Website development + interactive storefront flow demo
- `/services/apps` — App development + interactive booking flow demo
- `/services/software` — Software development + interactive lead pipeline demo
- `/services/seo` — Search engine optimisation + live snippet preview demo
- `/services/marketing` — Digital marketing + campaign-to-lead flow demo
- `/services/google-profile` — Google Business Profile + local listing demo
- `/services/attendance` — Attendance and staff tools + mock shift filter demo
- `/concepts` — Six labelled concepts (`Mode`, `Zest`, `Forma`, `Sprint`, `North`, `Studio`)
- `/studio` — Studio statement and workflow
- `/plan` — Full service picker and editable plan summary
- `/contact` — Brief composer with copy, download, share, and optional WhatsApp/email handoff
- `/privacy` — Storage and brief handoff explanation
