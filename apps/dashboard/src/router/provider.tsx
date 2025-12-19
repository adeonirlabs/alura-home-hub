import { createRouter, RouterProvider as TanStackRouterProvider } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/router-devtools'
import { routeTree } from './routes'

const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

export function RouterProvider() {
  return (
    <>
      <TanStackRouterProvider router={router} />
      {process.env.NODE_ENV === 'development' && <TanStackRouterDevtools position="bottom-right" router={router} />}
    </>
  )
}
