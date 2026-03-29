# Reproduction 3: Catch-all [...lang] Works But Is Risky

This branch reproduces the catch-all workaround for root localization by using `src/routes/[...lang]/index.tsx` while keeping `rewriteRoutes` for nested localized paths.

## Goal

Verify that catch-all can make localized root paths resolve, and document the tradeoffs.

## Setup

1. `npm install`
2. `npm run dev`

## Config Used

`vite.config.ts` keeps nested rewrite mappings:

- `en/contact -> contact`
- `de/kontakt -> contact`

## Routes In This Branch

- Static root route: `/`
- Catch-all route: `/*lang` via `src/routes/[...lang]/index.tsx`
- Contact route: `/contact`

## What To Test

- `/`
- `/en`
- `/de`
- `/contact`
- `/en/contact`
- `/de/kontakt`
- `/foo`
- `/en/does-not-exist`

## Reproduction Point

Catch-all handles localized roots, but also captures many non-localized and unknown paths.

Observed on this branch:

- `/` -> `200` (home page)
- `/en` -> `200` (catch-all page)
- `/de` -> `200` (catch-all page)
- `/contact` -> `200` (contact page)
- `/en/contact` -> `200` (contact page via rewrite)
- `/de/kontakt` -> `200` (contact page via rewrite)
- `/foo` -> `200` (catch-all page)
- `/en/does-not-exist` -> `200` (catch-all page)
- `/contact/missing` -> `200` (catch-all page)

This introduces conflict risk and hides routing mistakes, because routes that should likely be 404 can now resolve to a generic catch-all page.

## Why This Is Problematic

The workaround creates the same split routing model as the dynamic approach, plus a broader match surface:

- nested localized pages are config-driven (`rewriteRoutes`)
- root and unknown segments are catch-all filesystem-driven

As route count grows, catch-all can become a silent fallback that masks missing routes and complicates route ownership.
