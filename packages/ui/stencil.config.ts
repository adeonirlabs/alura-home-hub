import type { Config } from '@stencil/core'
import { reactOutputTarget } from '@stencil/react-output-target'
import { vueOutputTarget } from '@stencil/vue-output-target'
import { postcss } from '@stencil-community/postcss'
import tailwindcss from '@tailwindcss/postcss'
import postcssImport from 'postcss-import'
import { inlineSvg } from 'stencil-inline-svg'

export const config: Config = {
  namespace: 'home-hub-ui',
  plugins: [
    postcss({
      plugins: [postcssImport(), tailwindcss()],
      injectGlobalPaths: ['src/styles.css'],
    }),
    inlineSvg(),
  ],
  devServer: {
    port: 9006,
    openBrowser: false,
    reloadStrategy: 'pageReload',
  },
  outputTargets: [
    {
      type: 'dist-custom-elements',
      customElementsExportBehavior: 'auto-define-custom-elements',
      externalRuntime: false,
    },
    {
      type: 'dist',
      esmLoaderPath: '../loader',
    },
    reactOutputTarget({
      outDir: '../ui-react/src/components',
      stencilPackageName: '@home-hub/ui',
    }),
    vueOutputTarget({
      componentCorePackage: '@home-hub/ui',
      proxiesFile: '../ui-vue/src/components.ts',
      includeDefineCustomElements: true,
    }),
  ],
  testing: {
    browserHeadless: 'shell',
  },
}
