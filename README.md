# Portfolio — sunandangupta.dev

Personal portfolio website built with Next.js, TypeScript, and TailwindCSS.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

- `lib/data.ts` — single source of truth for profile, skills, experience, projects, achievements. Edit this to update site content.
- `content/blog/*.md` — blog posts (markdown with frontmatter: `title`, `date`, `description`, `tags`). Add a new `.md` file to publish a post.
- `app/` — one-page portfolio (Home with anchored sections) + Blog.
- `public/Sunandan_Resume_SDE.pdf` — your resume PDF (linked from the hero "Download Resume" button).

## SEO

- JSON-LD `Person` schema (site-wide) and `BlogPosting` schema (per post).
- `sitemap.xml` and `robots.txt` generated at `app/sitemap.ts` / `app/robots.ts`.
- Per-page metadata and Open Graph tags.

## Deploy to Cloudflare Pages

1. Buy `sunandangupta.dev` from Cloudflare Registrar.
2. Go to **Cloudflare Dashboard → Pages → Create a project**.
3. Connect GitHub and select `sunandan85/portfolio`.
4. Build settings:
   - Framework preset: `Next.js`
   - Build command: `npm run build`
   - Output directory: `dist`
5. Click **Save and Deploy**.
6. After first deploy, go to **Custom domains** and add `sunandangupta.dev`. Cloudflare handles DNS automatically.

## TODO

- Replace placeholder blog posts with real content.
- Add `sunandangupta.dev` custom domain in Cloudflare Pages.
