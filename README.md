# Shivam Hegadi, an engineering journal

Personal site for documenting 3D printing, electronics, PCB design, CAD, programming, and
robotics projects. Built with Next.js (App Router), TypeScript, and Tailwind CSS. Content
lives as markdown files, not a database, so it's easy to edit by hand or through the admin
area.

## Running it locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Then open http://localhost:3000. Edit `.env.local` and change `ADMIN_PASSWORD` before you
use the admin area for anything real, the default is a placeholder.

## Project structure

```
content/
  projects/*.md      one markdown file per project, frontmatter + body
  articles/*.md       one markdown file per article, frontmatter + body
public/images/        cover images (SVG placeholders included, swap for real photos)
src/
  app/                 pages (App Router)
    projects/          projects listing + [slug] detail page
    blog/               articles listing + [slug] detail page
    about/
    login/
    admin/               admin dashboard, new/edit forms for projects and articles
    api/
      auth/               login/logout, sets a signed cookie
      admin/               CRUD routes that read/write the markdown files in content/
  components/           shared UI: cards, tags, status badges, filter bars, forms
  lib/
    types.ts             shared TypeScript types for projects and articles
    content.ts            reads/writes/parses markdown + frontmatter, renders markdown to HTML
    auth.ts                password check + signed session cookie
    format.ts              date formatting helper
  middleware.ts          protects /admin pages and /api/admin routes
```

## Editing content

### In the browser, with Pages CMS

Sign in at https://app.pagescms.org with GitHub, give its app access to this repository, and
open it. "Blog posts" and "Projects" have a rich text editor and image uploads. Saving
commits to the branch you have open. The form fields are defined in `.pages.yml`.

### The easy way, through the admin area

Go to `/login`, enter the admin password, then `/admin`. You can create, edit, and delete
projects and articles from there. Saving writes directly to the matching `.md` file in
`content/projects` or `content/articles`.

This only works when the app is running as a live Node server (locally, or on a host with a
persistent filesystem like a VPS or a container). Static exports and most serverless
deployments (like Vercel's default setup) don't persist filesystem writes between requests, so
on those platforms treat the admin area as a way to draft content locally, then commit the
resulting markdown files.

### The direct way, editing markdown files

Every project and article is a single `.md` file with frontmatter (the `---` block at the
top) and a markdown body below it. Copy an existing file in `content/projects/` or
`content/articles/` as a template, the fields are documented by example.

For project pages, structure the body with `##` headings, the sample projects use this order:
What I was trying to make, Design process, Electronics and components, Build process,
Problems and failed attempts, What changed between versions, Final result. You don't have to
keep this exact structure, it's just what the sample content follows.

For images inside article or project body content, use standard markdown `![alt](path)`, or
for a captioned image use plain HTML directly in the markdown, which is supported:

```html
<figure>
  <img src="/images/your-photo.jpg" alt="description" />
  <figcaption>a caption explaining what's in the photo</figcaption>
</figure>
```

Code blocks use standard triple-backtick fences with a language tag, e.g. ```cpp, and get
syntax highlighting automatically.

## Replacing the sample content

Everything in `content/projects/` and `content/articles/` is sample content based only on the
general topics you build around: 3D printing, electronics, PCB design, CAD, programming, and
robotics. None of it is a real project or a real claim about anything you've built. Replace
the files with your actual projects and writing whenever you're ready, either by editing the
markdown directly or through the admin area. The cover images in `public/images/` are simple
placeholder line drawings, swap them for real photos of your projects.

## Changing the look

Colors are CSS variables at the top of `src/app/globals.css`, with a dark-mode set below
them. Fonts are in `tailwind.config.ts`. The `prose-journal` styles in `globals.css` cover
rendered markdown content. Nothing here uses a component library, so any class name is a plain
Tailwind utility class you can change directly in the component files.

## Deploying

This needs a Node.js server, not a purely static host, because the admin area writes to the
filesystem and the middleware needs a server runtime for the login cookie check. A small VPS,
a container host, or any Node-friendly platform works. If you deploy somewhere that can't
persist filesystem writes, edit content locally and redeploy instead of relying on the live
admin area.
