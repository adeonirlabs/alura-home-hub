import { createRootRoute, createRoute, Outlet } from '@tanstack/react-router'
import { DashboardPage } from '~/pages/dashboard'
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

export const routeTree = rootRoute.addChildren([dashboardRoute, profileRoute])
