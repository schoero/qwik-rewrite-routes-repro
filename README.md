# Reproduction 1: Dynamic [lang] Route For Root Paths

This branch reproduces the suggested workaround of adding a dynamic route for root localization (`src/routes/[lang]/index.tsx`) while keeping `rewriteRoutes` for nested paths.

## Goal

Verify whether dynamic root routing is a complete replacement for previous behavior where `/en/` rewrote to `/`.

## Setup

1. `npm install`
2. `npm run dev`

## Config Used

`vite.config.ts` keeps:

- `en/contact -> contact`
- `de/kontakt -> contact`

No explicit root rewrite is configured because this is the current limitation.

## Routes In This Branch

- Static root route: `/`
- Dynamic language root route: `/:lang` via `src/routes/[lang]/index.tsx`
- Contact route: `/contact`

## What To Test

- `/`
- `/en`
- `/de`
- `/contact`
- `/en/contact`
- `/de/kontakt`
- `/en/does-not-exist`
- `/foo`

## Observed Problem

Observed on this branch:

- `/` -> `200`
- `/en` -> `404`
- `/de` -> `404`
- `/contact` -> `200`
- `/en/contact` -> `200`
- `/de/kontakt` -> `200`
- `/en/does-not-exist` -> `200` and renders the dynamic `/:lang` page
- `/foo` -> `200` and renders the dynamic `/:lang` page

So the suggested dynamic root route does not solve localized root paths (`/en`, `/de`), while also broadening what can be matched by the dynamic route.

## Why This Is Not Equivalent

The original rewrite behavior provided one canonical root page (`/`) with localized root aliases.

With current behavior, root-localized paths are not rewritten and become `404`, even though nested rewritten paths continue to work.

The dynamic workaround also introduces side effects where unrelated single-segment paths can render the dynamic page.

Likely cause in this setup:

- `rewriteRoutes` with prefix `en` or `de` still processes those prefixes first.
- For `/en` and `/de`, the remaining path is empty and there is no mapping for that empty path.
- The request fails before the filesystem dynamic root route can serve localized root URLs.

The dynamic approach requires a separate route implementation and introduces split ownership:

- root handled by dynamic route logic
- nested paths handled by `rewriteRoutes`

That split is the core issue reproduced in this branch.
