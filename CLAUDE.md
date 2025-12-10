# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a pnpm monorepo for the Home Hub micro-frontend architecture using Single-SPA.

## Monorepo Structure

```
home-hub/
├── apps/           # Single-SPA applications
│   └── root/       # Root-config (orchestrator)
├── parcels/        # Shared Single-SPA parcels
└── packages/       # Shared libraries
```

## Commands

From workspace root:

```bash
pnpm start          # Start root-config dev server
pnpm lint           # Lint all packages
pnpm test           # Test all packages
pnpm build          # Build all packages
```

From individual packages:

```bash
pnpm --filter @home-hub/root-config start   # Start specific package
pnpm --filter @home-hub/root-config test    # Test specific package
```

## Architecture

- **Root Config** (`apps/root`): Orchestrates micro-frontends via import maps, runs on port 9000
- **Parcels** (`parcels/*`): Shared components mountable by any micro-frontend
- **Packages** (`packages/*`): Shared utilities and libraries
- **Organization**: `@home-hub` namespace for all packages

### Import Maps

Import maps are defined in `apps/root/src/index.ejs`:
- Shared dependencies (single-spa) loaded from CDN
- Local overrides injected when running in dev mode

## Tooling

- **Biome**: Linting and formatting (config at workspace root, packages extend with `"extends": "//"`)
- **Lefthook**: Git hooks (config at workspace root only, not in individual packages)
- **Vitest**: Testing framework

## Code Style

- 2 spaces for JS/TS indentation, tabs for other files
- Single quotes for JS/TS, double quotes for JSX
- Semicolons as needed (omitted when possible)
- Trailing commas everywhere
- Line width 120 characters
- Organize imports automatically

## Memory

- Before installing a new package, always check for latest version available, e.g. `npm view {package name} version`
