# Nutricopilot

Next.js + TypeScript app scaffolded following the [bulletproof-react](https://github.com/alan2207/bulletproof-react/blob/master/docs/project-structure.md) project structure, adapted for the Next.js App Router.

## Project structure

```
src/
├── app/         # Next.js App Router routes, layouts, providers
├── assets/      # Static files (images, fonts)
├── components/  # Shared components (ui, layouts)
├── config/      # Global config + env vars
├── features/    # Feature-based modules (primary code organization)
│   └── <feature>/
│       ├── api/
│       ├── components/
│       ├── hooks/
│       ├── stores/
│       ├── types/
│       └── utils/
├── hooks/       # Shared hooks
├── lib/         # Preconfigured external libraries (api client, etc.)
├── stores/      # Global state stores
├── testing/     # Test utilities and mocks
├── types/       # Shared TypeScript types
└── utils/       # Shared utility functions
```

## Architectural rules

Code flows in one direction: `shared -> features -> app`.

- Shared modules (`components`, `hooks`, `lib`, `utils`, etc.) must not import from `features` or `app`.
- `features/*` must not import from `app`; avoid cross-feature imports — compose features at the `app/` layer.

Boundaries are enforced via `eslint-plugin-import` `no-restricted-paths` in `eslint.config.mjs`.

## Getting started

```bash
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run lint` — run ESLint
# nutri-copilot
