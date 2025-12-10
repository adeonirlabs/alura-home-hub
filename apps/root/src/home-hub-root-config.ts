import { registerApplication, start } from 'single-spa'

registerApplication({
  name: '@home-hub/sidebar',
  app: () =>
    import(
      /* webpackIgnore: true */ // @ts-expect-error-next
      '@home-hub/sidebar'
    ),
  activeWhen: ['/'],
  customProps: {
    domElement: document.getElementById('sidebar'),
  },
})

start({
  urlRerouteOnly: true,
})
