---
name: verify
description: Build/launch/drive recipe for browser-verifying CodeJunx (Next.js 14 App Router, no backend). Use when asked to verify a UI change actually works, not just that it builds/lints.
---

# Verifying CodeJunx end-to-end

This is a Next.js 14 App Router app with **no backend** — all data lives in
`src/lib/data.ts` (seed) merged at runtime with a client-side store
(`src/lib/store.tsx`) persisted to `localStorage` (projects, services,
orders). Admin panel at `/admin` (passcode in `src/lib/admin-auth.ts`,
currently `codejunx-admin`).

## Build & launch

```bash
npm run build            # always rebuild before verifying — see gotcha below
npm run start -- -p 4500 &
sleep 5
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:4500/
```

## Driving it (Playwright)

No `playwright` devDependency in this repo. Install it standalone in the
scratchpad instead of adding it to package.json:

```bash
cd <scratchpad>/pw-test && npm init -y && npm install playwright@1.61.1
```

Chromium is already cached system-wide (`~/AppData/Local/ms-playwright`),
so this installs in seconds with no browser download. Pin the version to
match what's cached — check with `npx --yes playwright --version` first.

Key flows worth driving:
- `/admin` passcode gate → wrong code shows inline error → correct code
  (`codejunx-admin`) shows the shell.
- Admin → Projects → Add Project → fill title/description/tech-stack/price
  → Publish → confirm it appears on the **public** `/projects` grid and at
  `/projects/<slug>` using the normal `ProjectCard`/detail-page UI (this is
  the whole point of the store: admin content must render through the same
  components as seed content, not a separate admin-only preview).
- Buy Now → checkout modal → submit → Admin → Orders shows the purchase.
- Services quote modal → submit → Admin → Orders shows the service_request.
- Reload the admin tab and confirm it doesn't fall back to the passcode
  gate (sessionStorage) and that projects/orders survive (localStorage).
- Delete a project from Admin → confirm it disappears from the public site
  too (hidden-slug filtering).

## Gotchas hit during verification (read before assuming "it's broken")

1. **`pkill -f "next start"` / `pkill -f "next dev"` silently fails to kill
   the process on this Windows + git-bash setup**, leaving a stale server
   bound to the port. Every subsequent "restart" then hits the *old*
   process serving a stale build (manifests referencing chunk hashes that
   no longer exist on disk → `ChunkLoadError` / ad-hoc 400s on
   `_next/static/chunks/...`). If a rebuilt app still 400s on its own JS
   chunks or serves stale content, **don't chase it as an app bug first** —
   check what's actually listening:
   ```bash
   netstat -ano | grep ":<port>" | grep LISTENING
   powershell -Command "Get-Process -Id <pid> | Select Id,StartTime"
   ```
   If `StartTime` predates your last rebuild, `Stop-Process -Id <pid>
   -Force` it directly (don't trust `pkill`), then restart.

2. **Next.js's built-in image optimizer only detects SVGs that start with
   an `<?xml ...?>` declaration** (see
   `node_modules/next/dist/server/image-optimizer.js` `detectContentType`
   — it magic-byte-sniffs for `<?xml`, not `<svg`). Any generated SVG
   placeholder that starts directly with `<svg xmlns=...>` gets a 400 from
   `/_next/image` in production (`next dev` may mask this). All SVGs in
   `public/projects/`, `public/avatars/`, `public/logo-mark.svg`, and
   `src/app/icon.svg` now carry the `<?xml version="1.0" encoding="UTF-8"?>`
   prefix — keep it if regenerating any of them.

3. Admin-uploaded images are stored as `data:` URLs (via `FileReader`).
   Next Image auto-sets `unoptimized: true` for any `data:`/`blob:` src
   (checked directly in `get-img-props.js`), so no extra `next.config`
   work is needed for those — but seed/static assets still go through the
   optimizer and are subject to gotcha #2.

4. Forms with custom JS validation (`toast.error(...)`) must have
   `noValidate` on the `<form>`, or a native `required` attribute on the
   first empty field intercepts submission before the JS handler ever
   runs — you'll see no toast and no visible error at all. Established
   pattern: `LoginForm`/`SignupForm`/admin forms all use
   `noValidate` + manual checks; forms with no custom messages (contact,
   quote request, checkout) rely on native `required` only and don't need it.
