import type { Config } from '@stencil/core'
import { reactOutputTarget } from '@stencil/react-output-target'
import { vueOutputTarget } from '@stencil/vue-output-target'
import tailwind, { setPluginConfigurationDefaults, tailwindHMR } from 'stencil-tailwind-plugin'

setPluginConfigurationDefaults({
  enableDebug: false,
  tailwindCssPath: './src/styles.css',
})

export const config: Config = {
  namespace: 'home-hub-ui',
  plugins: [tailwind(), tailwindHMR()],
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
