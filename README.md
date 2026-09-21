# Shivam Hegadi, an engineering journal

Personal site for documenting 3D printing, electronics, PCB design, CAD, programming, and
robotics projects. Built with Next.js (App Router), TypeScript, and Tailwind CSS. Content
(projects, articles, and site settings) lives in an Appwrite database, edited through the
admin area.

## Running it locally

```bash
npm install
cp .env.example .env.local
```

Then fill in the four `APPWRITE_*` variables in `.env.local`:

1. In the Appwrite console, open your project's Settings -> API Keys and create a key with
   `databases.read` and `databases.write` scopes.
2. Copy that key, the project's endpoint, and its project ID into `.env.local` as
   `APPWRITE_API_KEY`, `APPWRITE_ENDPOINT`, `APPWRITE_PROJECT_ID`. Pick any id for
   `APPWRITE_DATABASE_ID` (e.g. `main`).
3. Run the one-time setup and migration scripts:

```bash
npm run setup-appwrite    # creates the database, collections, attributes, indexes
npm run migrate-content   # imports content/*.md into Appwrite (only needed once)
npm run dev
```

Then open http://localhost:3000. Also change `ADMIN_PASSWORD` in `.env.local` before you use
the admin area for anything real, the default is a placeholder.

**Deploying to Appwrite Sites (or any other host):** set the same `APPWRITE_*` env vars (plus
`ADMIN_PASSWORD`/`ADMIN_SESSION_SECRET`) in that platform's environment variables — `.env.local`
is never deployed. Content is read from Appwrite at request time, so admin edits show up
immediately without a rebuild.

## Project structure

```
content/
  projects/*.md      sample markdown, only used by scripts/migrate-content.mjs
  articles/*.md       sample markdown, only used by scripts/migrate-content.mjs
public/images/        cover images (SVG placeholders included, swap for real photos)
scripts/
  setup-appwrite.mjs    creates the Appwrite database/collections/attributes (one-time)
  migrate-content.mjs   imports content/*.md into Appwrite (one-time)
src/
  app/                 pages (App Router)
    projects/          projects listing + [slug] detail page
    blog/               articles listing + [slug] detail page
    about/
    login/
    admin/               dashboard, new/edit forms, settings page
    api/
      auth/               login/logout, sets a signed cookie
      admin/               CRUD routes backed by the Appwrite database
  components/           shared UI: cards, tags, status badges, filter bars, forms
  lib/
    types.ts             shared TypeScript types for projects and articles
    content.ts            Appwrite-backed reads/writes for projects and articles
    settings.ts            Appwrite-backed site settings (identity, SEO, page visibility)
    appwrite.ts             server-side Appwrite client
    auth.ts                password check + signed session cookie
    format.ts              date formatting helper
  middleware.ts          protects /admin pages and /api/admin routes
```

## Editing content

Go to `/login`, enter the admin password, then `/admin`. You can create, edit, and delete
projects and articles from there, and manage site identity, SEO, and page visibility from
`/admin/settings`. Saving writes to the Appwrite database, so it works the same way locally
and on a serverless host like Appwrite Sites — changes show up immediately, no rebuild needed.

To hide a whole page (e.g. Projects) without deleting anything, go to `/admin/settings` and
uncheck it under "Page visibility" — the nav link disappears and the page shows a
"temporarily unavailable" message (or 404s for detail pages) until you re-enable it.

### Writing content

Every project and article body is markdown. For project pages, structure the body with `##`
headings, the sample projects use this order: What I was trying to make, Design process,
Electronics and components, Build process, Problems and failed attempts, What changed between
versions, Final result. You don't have to keep this exact structure, it's just what the sample
content follows.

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

The sample content in `content/projects/` and `content/articles/` (imported once via
`npm run migrate-content`) is based only on the general topics you build around: 3D printing,
electronics, PCB design, CAD, programming, and robotics. None of it is a real project or a
real claim about anything you've built. Once it's in Appwrite, edit or delete it through the
admin area — those `.md` files are no longer read by the app after migration. The cover images
in `public/images/` are simple placeholder line drawings, swap them for real photos of your
projects.

## Changing the look

Colors and fonts are defined in `tailwind.config.ts` (the `paper`, `ink`, `rust`, `copper`,
`pine` palette) and `src/app/globals.css` (the `prose-journal` styles used for rendered
markdown content). Nothing here uses a component library, so any class name is a plain
Tailwind utility class you can change directly in the component files.

## Deploying

This needs a Node.js server runtime (not a purely static export) because of the login
middleware and the API routes — Appwrite Sites, a VPS, a container host, or any other
Node-friendly platform all work. Content itself lives in Appwrite, not on disk, so serverless
and stateless hosts are fine: just make sure the four `APPWRITE_*` env vars (plus
`ADMIN_PASSWORD`/`ADMIN_SESSION_SECRET`) are set in that platform's environment variable
settings.
