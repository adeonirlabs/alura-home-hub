# Home Hub

A micro-frontend demo application built with Single-SPA.

![Login](docs/login.png)
![Dashboard](docs/dashboard.png)

## About

This is a study project based on Alura's [Micro Front-ends course](https://www.alura.com.br/formacao-cursos-micro-front-ends-implementando-arquitetura-single-spa), exploring micro-frontend architecture with Single-SPA.

**What's different from the original course:**

- Auth MFE uses Vue (course uses only React)
- Shared Design System built with StencilJS + Tailwind CSS (course uses Material UI)
- Zustand for cross-MFE state management (not in course)
- Custom design (not from course's Figma)

## Architecture

| Package | Port | Framework | Description |
| ------- | ---- | --------- | ----------- |
| Root Config | 9000 | - | Orchestrates micro-frontends via import maps |
| Utils | 9001 | - | Shared utilities and state management |
| Auth | 9002 | Vue 3 | Login and registration |
| Sidebar | 9003 | React 19 | Navigation sidebar |
| Dashboard | 9004 | React 19 | Main dashboard content |
| Toast Center | 9005 | React 19 | Toast notifications (parcel) |
| UI | - | StencilJS | Shared design system with React/Vue wrappers |

## Tech Stack

- **Orchestration**: Single-SPA, single-spa-layout
- **Build**: Turborepo, pnpm workspaces, Webpack
- **Frameworks**: React 19, Vue 3, StencilJS
- **Routing**: TanStack Router (dashboard internal routes)
- **Styling**: Tailwind CSS v4
- **State**: Zustand (vanilla stores for cross-MFE state)
- **Linting**: Biome (JS/TS/CSS), Oxlint + Prettier (Vue - Biome lacks Vue support)

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm 10+

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm start
```

Open [http://localhost:9000](http://localhost:9000) in your browser.

## Project Structure

```
apps/
  root/           # Orchestrator (port 9000)
  utils/          # Shared stores (port 9001)
  auth/           # Vue MFE (port 9002)
  sidebar/        # React MFE (port 9003)
  dashboard/      # React MFE (port 9004)
parcels/
  toast-center/   # Toast notifications (port 9005)
packages/
  ui/             # StencilJS components
  ui-react/       # React wrappers
  ui-vue/         # Vue wrappers
```

## Credits

- Based on [Alura's Micro Front-ends course](https://www.alura.com.br/formacao-cursos-micro-front-ends-implementando-arquitetura-single-spa)
- Design and additional features by [Adeonir Kohl](https://github.com/adeonir)
