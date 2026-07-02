# Portfolio CMS (Admin)

Manage projects at **`/admin`** without editing `lib/projects-data.ts`.

## Setup (Railway Postgres)

1. Create a **PostgreSQL** database on [Railway](https://railway.app).
2. Copy **`DATABASE_PUBLIC_URL`** (or private `DATABASE_URL` if the app runs on Railway).
3. In `rbp-portfolio/.env`:

   ```env
   DATABASE_URL="postgresql://..."
   ADMIN_PASSWORD="your-long-secret-password"
   ```

4. Push schema and seed demo projects:

   ```bash
   npm run db:push
   npm run db:seed
   ```

5. Restart dev server, open [http://localhost:3000/admin/login](http://localhost:3000/admin/login).

## Image uploads

When **`DATABASE_URL`** is set (Railway, Supabase, etc.), admin uploads save the **image bytes in Postgres** (`MediaAsset` table) and return a URL like `/api/media/clxyz…`. Vercel serves them from the database — no Blob or local disk needed.

Fallback order:

1. **Database** (`MediaAsset`) if `DATABASE_URL` is configured  
2. **Vercel Blob** if `BLOB_READ_WRITE_TOKEN` is set (no DB)  
3. **Local folder** `public/uploads/projects/` in dev without a database  

### Vercel + Railway

Ensure **`DATABASE_URL`** on Vercel points to your Railway Postgres (public URL). Redeploy, then re-upload project images in admin.

## Commands

| Script | Purpose |
|--------|---------|
| `npm run db:generate` | Regenerate Prisma client |
| `npm run db:push` | Apply schema to database |
| `npm run db:seed` | Import static `PROJECTS` once (skips if DB has rows) |

## Features

- Project CRUD: images, copy, tech stack, case studies, live URL
- **Tech loop preview** in the editor (svgl logos + optional custom logo URL)
- **Uniform 16:10 card images** on the public grid, with drag/zoom crop in the admin form
- **Draft / published** toggle
- Image upload → **Postgres `MediaAsset`** when `DATABASE_URL` is set; optional Vercel Blob or local disk otherwise
- Public site uses **ISR (60s)** + revalidate on save

## Security

- `/admin` and `/api/admin/*` require a signed session cookie (password login).
- `/admin` is blocked in `robots.txt` and uses `noindex` metadata.
- Do not commit `.env`. Use a strong `ADMIN_PASSWORD` (8+ characters).

## Database tables

| Table | Purpose |
|-------|---------|
| `Project` | Core metadata (title, slug, copy, publish state) |
| `ProjectImage` | Gallery / banner images |
| `ProjectTechItem` | Tech stack (infinity scroller) |
| `ProjectHighlight` | Summary bullet points |
| `CaseStudy` | Case study sections |

Child rows cascade-delete when a project is removed.

## Without a database

The public site still works from `lib/projects-data.ts`. The admin UI needs a connected database to save projects.
