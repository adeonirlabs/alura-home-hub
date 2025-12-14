import { registerApplication, start } from 'single-spa'

const authRoutes = ['/signin', '/signup']

registerApplication({
  name: '@home-hub/sidebar',
  app: () =>
    import(
      /* webpackIgnore: true */ // @ts-expect-error-next
      '@home-hub/sidebar'
    ),
  activeWhen: (location) => !authRoutes.includes(location.pathname),
  customProps: {
    domElement: document.getElementById('sidebar'),
  },
})

registerApplication({
  name: '@home-hub/dashboard',
  app: () =>
    import(
      /* webpackIgnore: true */ // @ts-expect-error-next
      '@home-hub/dashboard'
    ),
  activeWhen: (location) => !authRoutes.includes(location.pathname),
  customProps: {
    domElement: document.getElementById('content'),
  },
})

registerApplication({
  name: '@home-hub/auth',
  app: () =>
    import(
      /* webpackIgnore: true */ // @ts-expect-error-next
      '@home-hub/auth'
    ),
  activeWhen: authRoutes,
  customProps: {
    domElement: document.getElementById('auth'),
  },
})

start({
  urlRerouteOnly: true,
})
