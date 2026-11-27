# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Use `pnpm` exclusively; `.tool-versions` pins Node.js 24.8.0. Core commands:

```bash
# Development
pnpm dev              # Start dev server (Mac/Linux)
pnpm win-dev          # Start dev server (Windows)
pnpm build            # Production build
pnpm start            # Run production build

# Code quality
pnpm check            # Lint and format check with Biome
pnpm check:fix        # Auto-fix linting and formatting issues
pnpm typecheck        # Run TypeScript checks (includes react-router typegen)

# Testing
pnpm test             # Run tests once
pnpm test:watch       # Watch mode
pnpm test:ui          # UI dashboard
pnpm test:coverage    # Coverage report

# Other
pnpm gen:i18n-ts      # Generate i18n TypeScript types (currently broken; see Env And i18n)
pnpm storybook        # Start Storybook dev server
```

**Important**: `pnpm dev` and `pnpm start` set `NODE_TLS_REJECT_UNAUTHORIZED=0`; do not replace them with raw `react-router` commands unless you also preserve that env var.

**Pre-commit hook flow** (enforced by Lefthook): `pnpm check:fix` → `pnpm typecheck` → `pnpm test`. Verify this flow passes before finalizing changes.

## Architecture

This is a single-package React Router v7 SSR app (not a monorepo).

### Route Wiring

Routes are declared manually in `app/routes.ts`; there is no file-system route discovery. Structure:
- Public routes: home `/`, about, login
- API route: `api/locales/:lng/:ns` (serves i18n resources)
- Workbench: demo routes under `/workbench`
- Protected layout: auth-gated routes (form, feed, post, admin config) via `app/shared/layouts/protected.layout.tsx`

The protected layout's `clientLoader` checks `LocalStorageKey.ACCESS_TOKEN` and redirects to login if absent or expired. Keep all shared route code SSR-safe.

SSR is enabled (see `react-router.config.ts`). The `/about` page is prerendered.

### Entry Points

Real entry points are `app/entry.client.tsx`, `app/entry.server.tsx`, `app/root.tsx`, and `app/routes.ts`. The `root.tsx` wraps all routes with the provider stack.

### Provider Stack

Global providers are centralized in `app/shared/providers/main.provider.tsx`:
1. `AppEnvProvider` — wraps runtime env with strict validation (see `app/lib/arktype-env.lib.ts`)
2. Ant Design `ConfigProvider` and `App` component
3. React Query client and devtools

### Import Alias

`@/*` resolves to `app/*` (configured in vite.config.ts and tsconfig.json).

## Feature Structure

Features are organized in `app/features/` with a standard structure:

```
app/features/my-feature/
├── pages/          # Route components
├── components/     # Feature-specific UI
├── services/       # API clients (fetch logic)
├── interfaces/     # TS types
└── index.ts        # Barrel export
```

Shared components, hooks, utilities, layouts, and contexts are in `app/shared/`.

## Environment and i18n

### Env Parsing

Runtime env is parsed strictly in `app/lib/arktype-env.lib.ts`. Required vars: `VITE_API_URL`, `VITE_APP_NAME`, `VITE_CLIENT_ID`. Access via `getPublicEnv(import.meta.env)`. Vitest seeds these same `VITE_*` values in `vitest.setup.ts` alongside `matchMedia` and `localStorage` mocks.

### i18n Runtime Resources

i18n resources come from TypeScript modules in `app/features/locale/config/{en,th}/` and are served by the route `api/locales/:lng/:ns`. Typings live in `app/types/i18n/`, not `public/locales` (README.md is stale here).

**Known issue**: `pnpm gen:i18n-ts` is broken; it points to stale paths (`./public/locales/en` → `./app/models/types/i18n/resources.d.ts`). Fix before relying on it.

## Testing

Tests run in `jsdom` with setup from `vitest.setup.ts`. Tests can assume Testing Library cleanup plus global mocks (env, matchMedia, localStorage).

Test coverage excludes: node_modules, `.react-router`, `__mocks__`, builds, root/routes/entry files, config files, and type/interface/schema/constant files. See `vite.config.ts` test.coverage.exclude for details.

Storybook tests run as a separate Vitest project via the Storybook addon in browser mode (Playwright, Chromium).

## Git Hooks

Managed by Lefthook (`lefthook.yml`):
- **Pre-commit**: `pnpm check:fix` on staged files, then full `pnpm typecheck`
- **Pre-push**: `pnpm test`
- **Commit-msg**: Validates format via `git_hook/commit_msg.js`

Valid commit message formats:
- `[TYPE]: Message`
- `(PROJ-123[,PROJ-456]):[TYPE]: Message`

Allowed TYPE values: `FIX`, `FEAT`, `WIP`, `NONE`, `CHORE`, `CHANGE`, `UPDATE`, `REFACTOR`, `DOC`, `ADD`, `TEST`, `STYLE`.

## Build Configuration

- **Vite** (v7) with React Router plugin
- **Tailwind CSS 4** via `@tailwindcss/vite`
- **Babel React Compiler** (babel-plugin-react-compiler) applied only at build time
- **React Router DevTools** in dev mode
- Tsconfig paths alias for `@` → `app/`

TypeScript compilation: `pnpm typecheck` runs `react-router typegen` first, then `tsc`. The generated `.react-router/types/**/*` is included in tsconfig.json.

## Key Dependencies

**State**: TanStack Query (server state), Zustand (client state), React Hook Form (form state)  
**Auth**: remix-auth with remix-auth-form  
**UI**: Ant Design 5, Tailwind CSS, Emotion (CSS-in-JS)  
**Validation**: Zod, ArkType (runtime)  
**HTTP**: Axios  
**i18n**: i18next, remix-i18next  
**Date**: Day.js  

## Patterns and Conventions

- Services in `app/features/*/services/` encapsulate API calls; use Axios configured in `app/lib/`
- Protected routes checked via `LocalStorageKey.ACCESS_TOKEN` in the protected layout's `clientLoader`
- Shared components and hooks reusable across features; feature-specific components stay in their feature folder
- Prefer TypeScript strict mode; use Zod or ArkType for runtime validation at system boundaries
- No explicit exports needed for types in `*.interface.ts` or `*.schema.ts` files (auto-excluded from coverage)
