# rewriteRoutes Regression Reproduction (Qwik v2.0.0-beta.29)

This repository reproduces a regression where `rewriteRoutes` does not appear to work in `@qwik.dev/router` / `@qwik.dev/core` `2.0.0-beta.29`.

## Problem

`rewriteRoutes` is configured in `vite.config.ts` with localized prefixes and path mappings:

- `en`: `contact -> contact`
- `de`: `contact -> kontakt`

There is only one filesystem route:

- `/contact`

Expected localized URLs should resolve via rewrites.

## Reproduction

1. Install dependencies:

    ```bash
    npm install
    ```

2. Start the dev server:

    ```bash
    npm run dev
    ```

3. Visit the following URLs:

    - `http://localhost:5173/contact`
    - `http://localhost:5173/en/contact`
    - `http://localhost:5173/de/kontakt`

## Observed Behavior

- `/contact` resolves successfully (`200`)
- `/en/contact` returns `404`
- `/de/kontakt` returns `404`

## Expected Behavior

- `/en/contact` should rewrite to the contact page
- `/de/kontakt` should rewrite to the contact page
