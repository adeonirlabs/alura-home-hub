import { registerApplication, start } from 'single-spa'

registerApplication({
  name: '@single-spa/welcome',
  app: () =>
    import(
      /* webpackIgnore: true */ // @ts-expect-error-next
      'https://unpkg.com/single-spa-welcome/dist/single-spa-welcome.js'
    ),
  activeWhen: ['/'],
})

// registerApplication({
//   name: "@home-hub/navbar",
//   app: () =>
//     import(
//       /* webpackIgnore: true */ // @ts-expect-error-next
//       "@home-hub/navbar"
//     ),
//   activeWhen: ["/"],
// });

start({
  urlRerouteOnly: true,
})
