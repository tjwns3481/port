<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Cursor Cloud specific instructions

Single-service app: a Next.js 16 (App Router, Turbopack) web app. Node 22 + npm (see `package-lock.json`). Standard commands live in `package.json`: `npm run dev` (dev server on port 3000), `npm run build`, `npm run lint`. There is no test suite.

- Start the dev server as a long-running process (e.g. in a tmux-backed terminal), not with `npm run build`. Verify with `curl -s http://localhost:3000` (expect HTTP 200). Hot reload picks up edits to files under `src/app/` without a restart.
- `next dev`/`next build` re-write the `nextjs-agent-rules` block into `AGENTS.md`/`CLAUDE.md`; commit that block with your work to keep the tree clean (as the block itself notes).
