# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Vite dev server (http://localhost:5173)
npm run build      # tsc -b && vite build  -> dist/
npm run lint       # eslint . (flat config, TS + react-hooks + react-refresh)
npm run preview    # serve the built dist/

docker compose up --build   # multi-stage build -> nginx on http://localhost:3000
```

There is no test framework configured — no test runner, no test files. `npm run build` (type-check + bundle) and `npm run lint` are the only verification gates.

## Architecture

Static single-page portfolio: React 19 + TypeScript + Vite, no backend, no data fetching beyond one IP lookup. Deployed on Vercel: `vercel.json` sets the SPA fallback rewrite to `index.html`, cache and security headers, and `api/chat.ts` is the only Vercel Function. The nginx image (`Dockerfile` + `nginx.conf`) is kept for running locally with Docker and mirrors the same behavior.

`src/App.tsx` is the whole app shell: `Header` + `<Routes>` + `Footer`. One route:

- `/` — the portfolio, composed of section components (`Hero`, `Experience`, `Education`) rendered in sequence; `#contact` is the footer

**Content lives in `src/data/`, not in components.** `portfolio.ts` (bio, socials, experience, education) holds plain exported objects/arrays that the section components map over. Copy edits or a new job belong there.

**Ask AI** (`src/components/AskAI/`, `src/lib/askAI.ts`, `src/lib/siteContext.ts`): the system prompt is built from `portfolio.ts` plus `src/data/ai-context.md` (HTML comments stripped). Facts the assistant should know but the page doesn't show go in `ai-context.md`. Requests go to same-origin `/api/chat`, which `api/chat.ts` on Vercel (prod), nginx (Docker) or the Vite dev proxy forwards to DeepSeek with `DEEPSEEK_API_KEY` added server-side; never expose the key with a `VITE_` prefix.

**Adding a route requires three edits, not one:** the `<Route>` in `App.tsx`, the `canonicalUrls` map in `src/hooks/useCanonicalUrl.ts` (otherwise the page canonicalizes to the site root), and `sitemap.xml`.

### Component and styling convention

UI is Tailwind CSS v4 + shadcn/ui. There are no component `.css` files and no CSS modules; the only stylesheet is `src/styles/globals.css`.

- **UI components come only from the shadcn CLI** (`npx shadcn@latest add <name>`), never hand-written. They land in `src/components/ui/` (lowercase, CLI-owned). Restyle them through tokens or `className`, not by editing the generated files. If shadcn has no equivalent, compose existing shadcn components and say so rather than inventing one.
- Feature components keep the `src/components/<Name>/<Name>.tsx` layout and style layout/typography with Tailwind utilities inline. Don't add `.css` files. Use `cn()` from `@/lib/utils` (re-exported from the `cn` package) for conditional classes. The `@/*` alias points to `src/`.
- `components.json`: Radix base, `vega` preset, neutral base color, CSS file `src/styles/globals.css`.

**Tokens:** `src/styles/globals.css` is the single source of truth. `:root` holds the shadcn tokens (`--background`, `--primary`, `--muted-foreground`, `--border`, `--ring`…) plus `--highlight` (red accent), `--fs-base`/`--fs-xs` and `--max-width`; fonts and the `md` breakpoint live in `@theme`; `@theme inline` maps tokens to Tailwind colors so utilities like `bg-muted` and `text-highlight` work. **No raw hex outside `globals.css`.** A new color or size belongs in `:root` (and `@theme inline` if it needs a utility), not inline.

**Intentional theme choices:**
- `--radius: 0px` and every `--shadow-*` set to `0 0 #0000` (editorial look: square, flat). Not `none`: Tailwind composes rings and shadows into one `box-shadow` list, and `none` would wipe out card rings and focus rings.
- `--breakpoint-md: 769px`, so `md:`/`max-md:` split at the site's original `max-width: 768px` (768px = iPad portrait stays mobile).
- Light mode only (the `.dark` variant exists but is never applied). One typeface everywhere: Radio Canada (loaded from Google Fonts in `index.html`), black text on a `#f4f4f4` background.
- The fixed header is `z-40` so shadcn overlays and popovers (`z-50`) render above it.

**Cascade gotchas:**
- Never define `--text-*` in `:root`. That namespace is Tailwind's font-size scale, and overriding it silently resizes every shadcn component.
- Global element styles (`a`, `h1`–`h6`, `p`, `section`) live in `@layer base` so utilities can override them. Unlayered CSS beats Tailwind utilities.
- In Tailwind v4, named sizes like `text-base`/`text-sm` also set line-height. Use arbitrary sizes (`text-[1rem]`) when only the font size should change.
- Form controls get `line-height: normal` in the base layer; preflight would otherwise inherit the body's 1.4.

### TypeScript state

`tsconfig.app.json` (and `tsconfig.api.json` for `api/`) is `strict` with `noUnusedLocals`/`noUnusedParameters`, so unused variables break `npm run build`. ESLint bans `@ts-nocheck` and `any`, so type new code properly.

### Feature-specific notes

**Analytics** (`src/utils/analytics.ts`, called from `main.tsx`): fetches the visitor's IP from `api.ipify.org`, and skips injecting the gtag script for one hardcoded IP (the owner's, to avoid self-tracking). It is `async`, so GA loads a network round trip after mount.

### SEO files

`public/` is the only directory Vite copies to `dist/`. `robots.txt` and `sitemap.xml` both live in `public/`, so they ship with the build and the sitemap URL advertised in robots.txt resolves.
