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

## Image uploads on Vercel

Admin uploads use **Vercel Blob** in production (Vercel’s filesystem is read-only).

1. In the [Vercel dashboard](https://vercel.com) → your project → **Storage** → create a **Blob** store (or use an existing one).
2. Connect it to the project — Vercel adds `BLOB_READ_WRITE_TOKEN` automatically.
3. Redeploy. New uploads return a `https://….public.blob.vercel-storage.com/...` URL stored in the database.

Local dev without `BLOB_READ_WRITE_TOKEN` still saves to `public/uploads/projects/`.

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
- Image upload → **Vercel Blob** on production (`BLOB_READ_WRITE_TOKEN`), local `public/uploads/projects/` in dev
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
