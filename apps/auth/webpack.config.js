const path = require('node:path')
const { merge } = require('webpack-merge')
const singleSpaDefaults = require('webpack-config-single-spa-ts')
const { VueLoaderPlugin } = require('vue-loader')

module.exports = (webpackConfigEnv, argv) => {
  const defaultConfig = singleSpaDefaults({
    orgName: 'home-hub',
    projectName: 'auth',
    webpackConfigEnv,
    argv,
    outputSystemJS: false,
  })

  defaultConfig.module.rules = defaultConfig.module.rules.filter((rule) => !rule.test?.toString().includes('css'))

  // Remove the RegExp that externalizes all @home-hub/* packages
  // We want to bundle @home-hub/ui-vue and @home-hub/ui, but keep @home-hub/utils as external
  defaultConfig.externals = defaultConfig.externals.filter((ext) => !(ext instanceof RegExp))

  return merge(defaultConfig, {
    externals: ['vue', 'single-spa-vue', '@home-hub/utils'],
    devServer: {
      port: 9002,
    },
    resolve: {
      extensions: ['.ts', '.vue', '.js'],
      alias: {
        '~': path.resolve(__dirname, 'src'),
      },
    },
    module: {
      rules: [
        {
          test: /\.vue$/,
          loader: 'vue-loader',
        },
        {
          test: /\.ts$/,
          loader: 'ts-loader',
          options: {
            appendTsSuffixTo: [/\.vue$/],
            transpileOnly: true,
          },
        },
        {
          test: /\.css$/,
          use: ['style-loader', 'css-loader', 'postcss-loader'],
        },
      ],
    },
    plugins: [new VueLoaderPlugin()],
    watchOptions: {
      ignored: /node_modules\/(?!@home-hub)/,
      followSymlinks: true,
    },
  })
}
