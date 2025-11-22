# AI Coding Agent Instructions for `snip-pwa`

Concise, project-specific guidance for productive work in this Vite + React + TypeScript PWA.

## Overview
- Stack: Vite (`vite.config.ts`), React 18, TypeScript, TailwindCSS, PWA (manual service worker registration), lucide-react icons.
- App entry: `index.html` → `src/main.tsx` (mount + mobile viewport height fix) → `src/App.tsx` (layout + service worker registration).
- Purpose: Collect and submit a link with associated categories + optional `rotate` flag to a remote API (placeholder endpoint). Optimized for mobile fullscreen usage.

## Key Architecture & Data Flow
1. UI Composition: `App.tsx` renders background overlay + `Header`, `LinkForm`, `Footer`. Background image + grayscale applied inline; keep this layering (`absolute` + `relative z-10`) if altering layout.
2. Form Logic: `LinkForm.tsx` owns local `formData` state (url, categories[], rotate) and orchestrates submission via `useApiSubmit`.
3. Custom Hook: `hooks/useApiSubmit.ts` encapsulates async submission state (`isLoading`, `response`, `error`) and exposes `reset()`. Always call `reset()` when you want to clear transient success/error UI after a timed effect.
4. Network Layer: `utils/api.ts` contains `submitLink` – single POST using environment variables. New API calls should follow this pattern: isolated function, typed params & return via `types/index.ts`.
5. Types: Centralized in `src/types/index.ts` – extend here first before adding fields to form or API responses.
6. PWA: `App.tsx` registers `/sw.js` on `window.load`. Service worker `public/sw.js` implements cache-first with runtime population and versioned `CACHE_NAME`. Update `urlsToCache` + bump `CACHE_NAME` when adding new static assets.

## Environment Variables
- Uses `import.meta.env.VITE_REACT_APP_API_URL` and `VITE_REACT_APP_API_KEY` in `submitLink`. They must be prefixed with `VITE_` to be exposed to client build.
- When introducing new env vars: declare with `VITE_` prefix; reference via `import.meta.env.<NAME>`; never hardcode secrets.

## Build & Dev Workflows
```powershell
npm install
npm run dev      # Start local dev server
npm run build    # Production bundle
npm run preview  # Preview build output
npm run lint     # ESLint (config: `eslint.config.js`)
```
- No test framework present; do not invent one unless requested.
- Tailwind config in `tailwind.config.js`; scan `content` glob if adding new file types.

## Styling & Layout Conventions
- Utility-first styling with Tailwind; avoid inline styles except for dynamic/background use (see `App.tsx`).
- Mobile height handling: `main.tsx` sets `--app-height`; any full-height component should use `min-h-screen` or `height: var(--app-height)` pattern to avoid iOS viewport bugs.
- Scrollbars intentionally hidden via `.hide-scrollbar`; preserve accessibility by not hiding focus indicators.
- Animation utilities: custom classes `animate-dropdown`, `animate-pulse-subtle`; reuse rather than duplicating keyframes.

## Form & Interaction Patterns
- Category selection: internally defined static array in `LinkForm.tsx`. If making dynamic, extract to `utils/categories.ts` or fetch before render—ensure stable IDs.
- Removal of a selected category is triggered by clicking the pill (stopPropagation pattern). Preserve this interaction unless redesigning UX.
- Submit button state transitions: shows spinner when `isLoading`, green success state for 2s based on `response.success`. Maintain timing logic (`setTimeout`) if refactoring.
- Validation is minimal: require `url` and at least one category. Extend by guarding before calling `submit()`; keep early return pattern.

## Service Worker & PWA Notes
- Registration path must match deployed asset path (`/sw.js`). If relocating, update both `public/` file and registration call.
- Static precache list: `urlsToCache` in `sw.js`. Add new root-level public assets explicitly.
- Versioning: increment `CACHE_NAME` to force cache invalidation on asset strategy changes.

## Performance & Bundling
- `lucide-react` excluded from optimizeDeps in `vite.config.ts`; keep exclusion unless measuring improved cold-start. Import icons individually (`{ Cuboid as Cube }`).
- Avoid large inline images; background currently remote-hosted via Pexels URL. Consider local hosting for offline support—then add to `urlsToCache`.

## Extension Guidelines
When adding features:
1. Define/extend types in `types/index.ts`.
2. Add API wrapper in `utils/api.ts` with clear typing, returning structured `{ success, message, ... }`.
3. Expose hook(s) in `hooks/` for stateful logic; keep network + state separation from components.
4. Keep component props minimal; prefer local state in form-like components unless global state introduced.
5. Update service worker only after confirming new assets or caching strategy modifications.

## Common Pitfalls to Avoid
- Forgetting `VITE_` prefix for env vars (will be undefined at runtime).
- Modifying `submitLink` without updating error handling (UI relies on `success` boolean consistency).
- Adding full-height components that ignore `--app-height` leading to iOS viewport clipping.
- Changing service worker file path without matching registration code.

## Quick Examples
- New API call pattern:
```ts
// types/index.ts
export interface SubmitFooResponse { success: boolean; message: string; count: number; }

// utils/api.ts
export const submitFoo = async (payload: FooData): Promise<SubmitFooResponse> => {
  const res = await fetch(import.meta.env.VITE_FOO_ENDPOINT, { method: 'POST', body: JSON.stringify(payload) });
  return res.json();
};

// hooks/useSubmitFoo.ts
// Mirror useApiSubmit state shape for UI consistency.
```
- Height-safe component container:
```tsx
<div className="min-h-screen" style={{ height: 'var(--app-height)' }}>...</div>
```

---
If any sections need clarification (e.g., expanding dynamic categories, adding tests, refining caching), please specify and I can iterate.
