import { resolve } from 'node:path'
import { defineBuildConfig } from 'unbuild'

export default defineBuildConfig({
  entries: ['src/home-hub-utils'],
  declaration: true,
  clean: true,
  rollup: {
    emitCJS: false,
  },
  alias: {
    '~': resolve(__dirname, 'src'),
  },
  externals: ['zustand', 'zustand/vanilla'],
})
