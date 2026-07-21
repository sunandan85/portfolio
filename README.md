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
- `public/resume.pdf` — drop your resume PDF here (linked from the hero "Download Resume" button).

## SEO

- JSON-LD `Person` schema (site-wide) and `BlogPosting` schema (per post).
- `sitemap.xml` and `robots.txt` generated at `app/sitemap.ts` / `app/robots.ts`.
- Per-page metadata and Open Graph tags.

## TODO

- Add `public/resume.pdf`.
- Replace placeholder blog posts with real content.
- Deploy to Vercel and point `sunandangupta.dev` at it.
