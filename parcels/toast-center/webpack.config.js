const path = require('node:path')
const { merge } = require('webpack-merge')
const singleSpaDefaults = require('webpack-config-single-spa-react-ts')

module.exports = (webpackConfigEnv, argv) => {
  const defaultConfig = singleSpaDefaults({
    orgName: 'home-hub',
    projectName: 'toast-center',
    webpackConfigEnv,
    argv,
    outputSystemJS: false,
  })

  defaultConfig.module.rules = defaultConfig.module.rules.filter((rule) => !rule.test?.toString().includes('css'))

  return merge(defaultConfig, {
    externals: ['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', 'single-spa-react', '@home-hub/utils'],
    devServer: {
      port: 9005,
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
