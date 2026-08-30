# Shashank Portfolio

![Portfolio preview](./public/portfolio.png)

A personal portfolio built with Next.js, TypeScript, Tailwind CSS, GSAP, Motion, WebGL, and Lenis. It includes Home, Projects, About, and Contact sections.

Live site: [shashankk.dev](https://shashankk.dev)

## Requirements

- Node.js 20.9 or newer
- npm 10 or newer
- Git

## Run the project after cloning

```bash
git clone <repository-url>
cd <repository-folder>
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

No environment variables are required for the static portfolio. If you add an API or external service later, create a `.env.local` file and keep it out of Git.

## Useful commands

| Command                | Purpose                      |
| ---------------------- | ---------------------------- |
| `npm run dev`          | Start the development server |
| `npm run build`        | Create a production build    |
| `npm run start`        | Start the production build   |
| `npm run typecheck`    | Check TypeScript             |
| `npm run lint`         | Run ESLint                   |
| `npm run format`       | Format the project           |
| `npm run format:check` | Check formatting             |

## Add or update a project

Projects are stored in `data/projects.json`. There is no admin dashboard or database.

1. Add your project image to `public/uploads/projects/`.
2. Open `data/projects.json`.
3. Copy an existing project object and replace its content.
4. Set the image path to `/uploads/projects/your-image.webp`.
5. Set `published` to `true` and give the project a unique `id`, `slug`, and `sortOrder`.
6. Restart the dev server if the project list does not update.

Example image entry:

```json
{
  "src": "/uploads/projects/my-project.webp",
  "alt": "My project dashboard showing analytics",
  "fit": "contain",
  "focalX": 50,
  "focalY": 50,
  "scale": 1
}
```

Each project can include:

- `title`, `tagline`, `description`, `summary`
- `role`, `year`, `timeline`, and `status`
- `images` and optional `backgroundImage`
- `techStack`, `highlights`, and `caseStudies`
- `liveUrl` or `designUrl`

The complete project shape is documented in `lib/projects-types.ts`.

## Update your personal details

Edit `lib/metadata.ts` to change:

- Name, title, description, and website URL
- Email address
- GitHub, LinkedIn, and X profile URLs
- SEO keywords and Open Graph image

Replace the portrait files in `public/` and update the image paths in the relevant Hero component if needed.

## Add links to the “Let’s connect” icons

The icons in the Contact card are currently display-only; they do not redirect anywhere.

To make an icon clickable, edit `components/contact/contact-card.tsx`:

1. Import `Link` from `next/link`.
2. Add an `href` to the relevant item in `SOCIAL_LINKS`, for example:

```tsx
{ label: "GitHub", href: siteConfig.social.github, kind: "github" }
```

3. Pass that URL to `SocialIcon` and wrap the icon with a `Link`:

```tsx
<Link href={link.href} target="_blank" rel="noopener noreferrer">
  <SocialIcon label={link.label} {...iconProps} />
</Link>
```

For the email icon, use `href: \`mailto:${siteConfig.email}\``. For GitHub, LinkedIn, or X, put the profile URL in `lib/metadata.ts`first, then use that value in`contact-card.tsx`.

## Project structure

```text
app/
  about/                  About page
  projects/               Projects page and detail routes
  page.tsx                Home page
  layout.tsx              Root layout, navigation, theme, and backdrop
  globals.css             Global styles and design tokens

components/
  about/                  About page sections
  contact/                Contact card and email copy button
  hero/                   Hero section and portrait animation
  layout/                 Navigation and shared layout components
  projects/               Project cards and detail sections
  shaders/                WebGL shader components
  ui/                     Shared UI primitives

data/projects.json        Portfolio project content
lib/metadata.ts           Site and social profile configuration
lib/projects-types.ts     Project data types
public/                   Images, icons, fonts, and static assets
```

## Production

Test the production build locally:

```bash
npm run build
npm run start
```

The project can be deployed to Vercel or any platform that supports Next.js.

## License

This project is for personal and commercial use. Update the content and branding before deploying your own portfolio.
