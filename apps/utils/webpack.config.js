const path = require('node:path')
const { merge } = require('webpack-merge')
const singleSpaDefaults = require('webpack-config-single-spa-ts')

module.exports = (webpackConfigEnv, argv) => {
  const defaultConfig = singleSpaDefaults({
    orgName: 'home-hub',
    projectName: 'utils',
    webpackConfigEnv,
    argv,
    outputSystemJS: false,
  })

  return merge(defaultConfig, {
    externals: ['universal-cookie', 'uuid', 'zustand', 'zustand/vanilla'],
    devServer: {
      port: 9001,
    },
    resolve: {
      alias: {
        '~': path.resolve(__dirname, 'src'),
      },
    },
  })
}
