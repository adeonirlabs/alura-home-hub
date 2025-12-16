const path = require('node:path')
const { merge } = require('webpack-merge')
const singleSpaDefaults = require('webpack-config-single-spa-react-ts')

module.exports = (webpackConfigEnv, argv) => {
  const defaultConfig = singleSpaDefaults({
    orgName: 'home-hub',
    projectName: 'dashboard',
    webpackConfigEnv,
    argv,
    outputSystemJS: false,
  })

  defaultConfig.module.rules = defaultConfig.module.rules.filter((rule) => !rule.test?.toString().includes('css'))

  // Remove the RegExp that externalizes all @home-hub/* packages
  // We want to bundle @home-hub/ui-react and @home-hub/ui, but keep @home-hub/utils as external
  defaultConfig.externals = defaultConfig.externals.filter((ext) => !(ext instanceof RegExp))

  return merge(defaultConfig, {
    externals: ['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', 'single-spa-react', '@home-hub/utils'],
    devServer: {
      port: 9004,
    },
    resolve: {
      alias: {
        '~': path.resolve(__dirname, 'src'),
      },
    },
    module: {
      rules: [
        {
          test: /\.css$/,
          use: ['style-loader', 'css-loader', 'postcss-loader'],
        },
      ],
    },
    watchOptions: {
      ignored: /node_modules\/(?!@home-hub)/,
      followSymlinks: true,
    },
  })
}
