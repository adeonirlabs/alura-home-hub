# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a pnpm monorepo for the Home Hub micro-frontend architecture using Single-SPA.

## Commands

From workspace root:

```bash
pnpm start     # Start all micro-frontends (via Turborepo)
pnpm lint      # Lint all packages
pnpm build     # Build all packages
```

From individual packages:

```bash
pnpm --filter @home-hub/root-config start          # Start root-config only
pnpm --filter @home-hub/sidebar start              # Start sidebar only
pnpm --filter @home-hub/dashboard start            # Start dashboard only
```

## Architecture

Single-SPA micro-frontend architecture with shared dependencies loaded from CDN.

### Port Assignments

- **Root Config** (`apps/root`): Port 9000 - orchestrates micro-frontends via import maps
- **Sidebar** (`apps/sidebar`): Port 9001 - React micro-frontend with Tailwind CSS, Radix UI, Framer Motion
- **Dashboard** (`apps/dashboard`): Port 9002 - React micro-frontend with Tailwind CSS
- **Auth** (`apps/auth`): Port 9003 - Vue micro-frontend with Tailwind CSS

### Import Maps

Import maps are defined in `apps/root/src/index.ejs`:

- Shared dependencies (react, react-dom, single-spa) loaded from CDN (esm.sh, jsdelivr)
- Local overrides injected via `isLocal` flag when running in dev mode
- Micro-frontends registered in `apps/root/src/home-hub-root-config.ts`

### Adding a New Micro-Frontend

1. Create new app in `apps/` using Single-SPA conventions
2. Export `bootstrap`, `mount`, `unmount` lifecycles
3. Add to import map in `apps/root/src/index.ejs` (both CDN and local sections)
4. Register in `apps/root/src/home-hub-root-config.ts` with `registerApplication()`
5. Add externals to webpack config for shared dependencies
6. Assign the next available port (9001, 9002, 9003...)

## Tooling

- **Turborepo**: Parallel task execution across packages
- **Biome**: Linting and formatting for JS/TS/JSON/CSS files
- **Oxlint**: Linting for Vue files
- **Prettier**: Formatting for Vue files (Biome has poor Vue support)
- **Lefthook**: Pre-commit hooks

### Linting Strategy

The monorepo uses different tools for React and Vue MFEs:

| Tool     | Purpose    | Files                    |
| -------- | ---------- | ------------------------ |
| Biome    | Lint + Fmt | `*.{js,ts,tsx,json,css}` |
| Oxlint   | Lint       | `*.vue`                  |
| Prettier | Format     | `*.vue`                  |

**Configuration inheritance pattern:**

- Root configs: `biome.json`, `oxlint.json`, `.prettierrc`
- Each MFE extends the root config (e.g., `"extends": ["../../oxlint.json"]`)

**Pre-commit hooks (lefthook.yml):**

- Biome runs on js, ts, tsx, json, css files
- Oxlint + Prettier runs on vue files

## Code Style

- 2 spaces for js|ts indentation
- Single quotes for js|ts, double quotes for jsx
- Semicolons omitted when possible
- Trailing commas everywhere
- Line width 120 characters
- Organize imports automatically

## Package Management

- Always use `pnpm add {package}` to install dependencies, never add manually to package.json
