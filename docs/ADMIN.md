# Portfolio projects (static JSON)

Projects are stored in **`data/projects.json`** — no database required. The public site reads this file at build time for fast loads and zero cold-start database latency.

## Edit projects

1. Open **`data/projects.json`** and add or update a project object.
2. For images, use either:
   - **External URL** — `"src": "https://..."`
   - **Local file** — put the file in `public/uploads/projects/` and use `"src": "/uploads/projects/your-image.webp"`
   - **Hover ambient background** — `"backgroundImage": "/project-backgrounds/sunburst.webp"` (revealed behind the preview frame on card hover; assets live in `public/project-backgrounds/`)
3. Restart the dev server or redeploy.

Copy an existing project block in the JSON file and change the fields. Shape matches `ProjectRecord` in `lib/projects-types.ts`.

## Images

| Approach | Example `src` |
|----------|----------------|
| External CDN | `https://images.unsplash.com/...` |
| Local static | `/uploads/projects/hero.webp` |
| Vercel Blob | `https://....public.blob.vercel-storage.com/...` |

Do not embed base64 image data in JSON.

## Admin (`/admin`)

The admin area is **read-only** in static mode: it previews projects from JSON and links to live pages. To change content, edit `data/projects.json`.

Set `ADMIN_PASSWORD` in `.env` if you want to protect `/admin`.

## Commands

| Script | Purpose |
|--------|---------|
| `npm run dev` | Local development |
| `npm run build` | Production build |
| `npm run typecheck` | TypeScript check |

## Security

- `/admin` and `/api/admin/*` can require a signed session cookie when `ADMIN_PASSWORD` is set.
- `/admin` is blocked in `robots.txt` and uses `noindex` metadata.
- Do not commit `.env`.
