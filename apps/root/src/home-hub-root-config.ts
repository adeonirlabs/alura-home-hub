import { registerApplication, start } from 'single-spa'

registerApplication({
  name: '@home-hub/auth',
  app: () =>
    import(
      /* webpackIgnore: true */ // @ts-expect-error-next
      '@home-hub/auth'
    ),
  activeWhen: (location) => location.pathname === '/',
  customProps: {
    domElement: document.getElementById('auth'),
  },
})

registerApplication({
  name: '@home-hub/sidebar',
  app: () =>
    import(
      /* webpackIgnore: true */ // @ts-expect-error-next
      '@home-hub/sidebar'
    ),
  activeWhen: (location) => location.pathname.startsWith('/dashboard'),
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
  activeWhen: (location) => location.pathname.startsWith('/dashboard'),
  customProps: {
    domElement: document.getElementById('content'),
  },
})

start({
  urlRerouteOnly: true,
})
