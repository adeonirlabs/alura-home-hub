const { merge } = require('webpack-merge')
const singleSpaDefaults = require('webpack-config-single-spa-react-ts')

module.exports = (webpackConfigEnv, argv) => {
  const defaultConfig = singleSpaDefaults({
    orgName: 'home-hub',
    projectName: 'navbar',
    webpackConfigEnv,
    argv,
    outputSystemJS: false,
  })

  return merge(defaultConfig, {
    externals: ['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', 'single-spa-react'],
  })
}
