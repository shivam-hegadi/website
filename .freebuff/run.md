# Run doc — Shivam Hegadi journal (Next.js 15, App Router)

## 1. Reproduce the uncommitted artifacts

A fresh checkout needs these before the app will run:

1. **Dependencies** — `npm install` (this repo uses npm; `package-lock.json` is committed).
   `node_modules/` is already present in the main checkout.
2. **Env file** — `cp "<main checkout>/.env.local" ./.env.local` when working in a *separate*
   worktree. Never symlink it; copy it so per-worktree values (ports, secrets) can differ.
   This worktree IS the main checkout, so `.env.local` is already here. It holds
   `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` — do not print or commit its values.
3. **Content that the preview depends on** — the article work lives in
   `content/articles/*.md` (markdown + YAML frontmatter) and the cover images in
   `public/images/art-<slug>.jpg`. Nothing is generated at build time; the pages read these
   files at request/build time, so no extra step is needed.

## 2. Run the server

Default port is 3000 (`next dev`). Port 3000 is often already held by another thread's dev
server for this same checkout — check first and pick a free one if so:

```bash
lsof -nP -iTCP:3000 -sTCP:LISTEN      # who holds the default port
lsof -nP -iTCP:3210 -sTCP:LISTEN      # verify the port you intend to use is free
```

The preview for this thread runs **dev mode on port 3210**:

```bash
/opt/homebrew/bin/node ./node_modules/next/dist/bin/next dev -p 3210
```

Use the absolute node path: under `launchd` a bare `node`/`npx` fails because those shims
start with `#!/usr/bin/env node` and PATH is minimal.

### Detaching the server (macOS)

**Do not use `launchctl submit` for this project.** launchd-spawned processes are blocked by
macOS TCC from reading `~/Documents`, so the job exits (1/126) before it can even open its log
— the failure looks like a code problem but is a permissions problem. Plain
`nohup ... & disown` is reaped by the command runner when the tool call ends.

What works is opening a new session with Python, which also keeps the terminal's file access:

```bash
python3 - <<'EOF'
import subprocess
proj = "/Users/hello/Documents/Article Website"
log = open(proj + "/.freebuff/preview-<id>.log", "w")
p = subprocess.Popen(
    ["/opt/homebrew/bin/node", "./node_modules/next/dist/bin/next", "dev", "-p", "3210"],
    cwd=proj, stdout=log, stderr=subprocess.STDOUT,
    start_new_session=True, close_fds=True,
)
print("detached pid:", p.pid)
EOF
```

Then confirm it outlived the tool call and actually answers before registering:

```bash
sleep 8
ps -p <pid> -o pid=,command=
curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:3210/blog   # expect 200
```

Register the preview with `url = http://127.0.0.1:3210/blog` and that pid.
To stop it: `kill <pid>` (dev mode rebuilds on request, so no restarts are needed).

### Do not run `npm run build` while the dev server is up

Both write to the same `.next/` directory. A production build during a running dev server
leaves the browser requesting webpack chunks that no longer exist, and the page dies with
`Runtime Error: Cannot find module './NNN.js'` — that is a stale-chunk collision, not a code
bug. Fix by restarting: `kill <pid> && rm -rf .next`, then start dev again as above.
If you need to typecheck, run the build either before starting dev or after stopping it.
