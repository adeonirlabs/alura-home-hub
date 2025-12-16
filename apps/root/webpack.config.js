const { merge } = require('webpack-merge')
const singleSpaDefaults = require('webpack-config-single-spa-ts')
const HtmlWebpackPlugin = require('html-webpack-plugin')

const PORTS = {
  root: 9000,
  utils: 9001,
  ui: 9006,
  auth: 9002,
  sidebar: 9003,
  dashboard: 9004,
  toastCenter: 9005,
}

module.exports = (webpackConfigEnv, argv) => {
  const orgName = 'home-hub'
  const defaultConfig = singleSpaDefaults({
    orgName,
    projectName: 'root-config',
    webpackConfigEnv,
    argv,
    disableHtmlGeneration: true,
  })

  return merge(defaultConfig, {
    externals: ['@home-hub/utils'],
    devServer: {
      port: PORTS.root,
    },
    plugins: [
      new HtmlWebpackPlugin({
        inject: false,
        template: 'src/index.ejs',
        templateParameters: {
          isLocal: webpackConfigEnv?.isLocal,
          orgName,
          ...PORTS,
        },
      }),
    ],
  })
}
