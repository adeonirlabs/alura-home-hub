import './styles.css'
import singleSpaVue from 'single-spa-vue'
import { createApp, h } from 'vue'
import Root from './root.vue'

const lifecycles = singleSpaVue({
  createApp,
  appOptions: {
    render() {
      return h(Root)
    },
  },
})

export const { bootstrap, mount, unmount } = lifecycles
