## Goal

Convert the project from TanStack Start (SSR, file-based routing, server functions) to a plain React + Vite SPA with TypeScript. No visual or UX changes.

## What changes

**Stack swap**
- Remove: `@tanstack/react-start`, `@tanstack/react-router`, `@tanstack/router-plugin`, TanStack server entry, Cloudflare Worker config.
- Add: `react-router-dom` for routing.
- Keep: React 19, Tailwind v4 (`src/styles.css`), all shadcn/ui components, framer-motion, lucide-react, TanStack Query (optional, only if used).

**Routing migration**
- New `src/main.tsx` mounts `<App />` into `#root` with `BrowserRouter`.
- New `src/App.tsx` defines `<Routes>` mapping each existing route to its component:
  - `/` → `routes/index.tsx`
  - `/about`, `/contact`, `/login`, `/products`, `/tracking`
- Each route file is rewritten to export a plain React component (drop `createFileRoute`, `Route.useLoaderData`, etc.). UI/JSX kept verbatim.
- Replace `@tanstack/react-router` imports (`Link`, `useNavigate`) with `react-router-dom` equivalents. `<Link to="/x">` API is compatible.
- `__root.tsx` shell (html/head/body via `shellComponent`) replaced by `index.html` + a layout component (`SiteLayout`) wrapping `<Outlet />` in `App.tsx`. Page `<title>`/meta handled via small `useEffect` per page (no SSR needed).

**Files removed**
- `src/routes/__root.tsx`, `src/routeTree.gen.ts`, `src/router.tsx`, `src/server.ts`, `src/start.ts`
- `src/lib/api/example.functions.ts`, `src/lib/config.server.ts`, `src/lib/error-capture.ts`, `src/lib/error-page.ts`, `src/lib/lovable-error-reporting.ts` (TanStack-specific)
- `wrangler.jsonc` if present, Cloudflare-related vite plugin config

**Files added/edited**
- `index.html` (Vite SPA entry, includes `<div id="root">` and `<script type="module" src="/src/main.tsx">`)
- `src/main.tsx` (ReactDOM.createRoot)
- `src/App.tsx` (Router + Routes + SiteLayout)
- `vite.config.ts` simplified to `@vitejs/plugin-react` only with `@` alias
- `tsconfig.json` kept (already strict, compatible)
- All `src/routes/*.tsx` rewritten as plain components keeping identical JSX/Tailwind classes.
- `SiteLayout.tsx` updated to use `react-router-dom` `<Link>`/`<Outlet>`.

**Preserved exactly**
- `src/styles.css` (design tokens, themes)
- All assets (logo, founder, hero)
- All shadcn/ui components in `src/components/ui/`
- `CursorPop`, `ThemeToggle`, all visual effects, animations, copy

## Verification

- Build passes (`vite build`).
- Visit each route in preview: home, about, products, contact, login, tracking. Logo, fonts, colors, layout, animations, dark mode toggle all unchanged.

## Notes for the user

This is a big internal restructure (~15 files) but the website looks and behaves the same. You lose: SSR, server functions, file-based routing. You gain: simpler stack, faster dev, standard React SPA you can host anywhere.
