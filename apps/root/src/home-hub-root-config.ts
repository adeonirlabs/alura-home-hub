import { registerApplication, start } from 'single-spa'

registerApplication({
  name: '@home-hub/navbar',
  app: () =>
    import(
      /* webpackIgnore: true */ // @ts-expect-error-next
      '@home-hub/navbar'
    ),
  activeWhen: ['/'],
})

start({
  urlRerouteOnly: true,
})
