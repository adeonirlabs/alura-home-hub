import { createRootRoute, createRoute, Outlet } from '@tanstack/react-router'
import { DashboardPage } from '~/pages/dashboard'
import { DevicesPage } from '~/pages/devices'
import { ProfilePage } from '~/pages/profile'

const rootRoute = createRootRoute({
  component: () => <Outlet />,
})

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard/$userId',
  component: DashboardPage,
})

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard/$userId/profile',
  component: ProfilePage,
})

const devicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard/$userId/devices',
  component: DevicesPage,
})

export const routeTree = rootRoute.addChildren([dashboardRoute, profileRoute, devicesRoute])
