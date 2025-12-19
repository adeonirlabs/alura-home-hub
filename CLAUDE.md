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

| MFE | Port | Description |
| --- | ---- | ----------- |
| Root Config | 9000 | Orchestrates micro-frontends via import maps |
| Utils | 9001 | Shared utilities and state management |
| Auth | 9002 | Vue micro-frontend with Tailwind CSS |
| Sidebar | 9003 | React micro-frontend with Tailwind CSS, Framer Motion |
| Dashboard | 9004 | React micro-frontend with Tailwind CSS |
| Toast Center | 9005 | React parcel for toast notifications (Sonner) |

Ports are defined in each MFE's `webpack.config.js`. The root config has a `PORTS` constant that maps all ports for the import map.

### Directory Structure

- `apps/` - Full micro-frontend applications (auth, sidebar, dashboard, utils, root)
- `parcels/` - Single-SPA parcels (toast-center) - globally mounted components
- `packages/` - Shared packages (ui, ui-react, ui-vue)

### Design System (@home-hub/ui)

The design system provides shared UI components built with StencilJS, with auto-generated React and Vue wrappers.

**Packages:**
- `@home-hub/ui` - StencilJS web components (source of truth)
- `@home-hub/ui-react` - React wrappers for use in React MFEs
- `@home-hub/ui-vue` - Vue wrappers for use in Vue MFEs

**Available Components:**
- `ui-button` - Button with variants (primary, secondary, outline, ghost) and sizes
- `ui-input` - Text input with form support
- `ui-label` - Form label
- `ui-textarea` - Multi-line text input
- `ui-checkbox` - Checkbox with indeterminate state
- `ui-link` - Link with hover/focus styles
- `ui-card`, `ui-card-header`, `ui-card-content`, `ui-card-footer` - Card compound component
- `ui-dropdown`, `ui-dropdown-item`, `ui-dropdown-separator` - Dropdown menu
- `ui-dialog`, `ui-dialog-content`, `ui-dialog-header`, `ui-dialog-title`, `ui-dialog-description`, `ui-dialog-footer`, `ui-dialog-close` - Dialog/modal

**Usage in React MFEs:**
```tsx
import { UiButton, UiInput, UiCard, UiCardContent } from '@home-hub/ui-react'

<UiCard>
  <UiCardContent>
    <UiInput placeholder="Email" onUiInput={(e) => setValue(e.detail)} />
    <UiButton variant="primary" onUiClick={handleSubmit}>Submit</UiButton>
  </UiCardContent>
</UiCard>
```

**Usage in Vue MFEs:**
```vue
<script setup>
import { UiButton, UiInput } from '@home-hub/ui-vue'
</script>

<template>
  <UiInput v-model="email" placeholder="Email" />
  <UiButton variant="primary" @ui-click="handleSubmit">Submit</UiButton>
</template>
```

**Props and Events:**
- Props use camelCase: `customClass`, `inputId`, `htmlFor`
- Events are prefixed with `ui`: `onUiClick`, `onUiInput`, `onUiChange`, `onUiSelect`
- Use `slot="trigger"` and `slot="content"` for dropdown/dialog slots

### Utility Module (@home-hub/utils)

The utility module exports shared functionality for cross-MFE communication:

- **State Management**: Zustand vanilla stores (not React-specific) for framework-agnostic state
- **Entry point**: `apps/utils/src/home-hub-utils.ts` re-exports from `./stores` and `./types`
- **Auth Store**: `apps/utils/src/stores/auth.ts` - manages authentication state with localStorage persistence
- **Toast Store**: `apps/utils/src/stores/toast.ts` - manages toast notifications with ergonomic API (`toast.success()`, `toast.error()`, etc.)

The utility module must be built before other MFEs start (configured in `turbo.json` with `dependsOn`).

### Import Maps

Import maps are defined in `apps/root/src/index.ejs`:

- Shared dependencies (react, react-dom, single-spa) loaded from CDN (esm.sh, jsdelivr)
- Local overrides injected via `isLocal` flag when running in dev mode
- Micro-frontends registered in `apps/root/src/home-hub-root-config.ts`

### Routing Architecture

Routing uses `single-spa-layout` with declarative routes in `apps/root/src/index.ejs`:

- Routes defined in `<template id="single-spa-layout">` as a declarative HTML template
- The root-config (`apps/root/src/home-hub-root-config.ts`) uses `constructRoutes()`, `constructApplications()`, and `constructLayoutEngine()` from single-spa-layout
- Authentication redirects handled via `authStore.subscribe()` - redirects to `/dashboard` when logged in, `/` when logged out

### Adding a New Micro-Frontend

1. Create new app in `apps/` using Single-SPA conventions
2. Export `bootstrap`, `mount`, `unmount` lifecycles
3. Add to import map in `apps/root/src/index.ejs` (both CDN and local sections)
4. Register in `apps/root/src/home-hub-root-config.ts` with `registerApplication()`
5. Add externals to webpack config for shared dependencies
6. Assign the next available port (9001, 9002, 9003...)
7. If the MFE depends on `@home-hub/utils`, it will automatically wait for utils to build (configured in `turbo.json`)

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
- Tailwind classes are auto-sorted by Biome (`useSortedClasses` rule works with `className`, `cn`, `clsx`, `cva`)

## Package Management

- Always use `pnpm add {package}` to install dependencies, never add manually to package.json
