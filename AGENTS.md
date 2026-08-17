<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Cursor Cloud specific instructions

Single-service app: a Next.js 16 (App Router, Turbopack) WebGL portfolio carousel for roomy.page. Node 22 + npm. Standard commands live in `package.json` / `README.md`: `npm run dev` (port 3000), `npm run build` (static `out/` for Cloudflare Pages), `npm run lint`. There is no test suite.

- Start the dev server as a long-running process (tmux-backed), not `npm run build`. Verify with `curl -s http://localhost:3000` (HTTP 200). The page is a full-viewport WebGL canvas — a 200 alone does not prove the shader compiled; load it in a browser and check the console.
- Project content lives only in `src/components/ring/projects.js` plus images in `public/*.webp`. Do not reuse Viscose sample Behance art. Heading type is Satoshi (not PP Neue Montreal). Korean labels use Pretendard.
- `next.config.ts` sets `output: "export"`. After a production build, serve `out/` — `next start` is not the static path.
- GLSL in `src/components/shaders/` compiles in the browser. A green `next build` does not catch shader typos.
- `next dev`/`next build` re-write the `nextjs-agent-rules` block into `AGENTS.md`/`CLAUDE.md`; commit that block with your work to keep the tree clean.

