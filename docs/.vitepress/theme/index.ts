import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { h } from 'vue'
import ArchiveIndex from './ArchiveIndex.vue'
import LatestSources from './LatestSources.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'home-features-after': () => h(LatestSources)
    })
  },
  enhanceApp({ app }) {
    app.component('ArchiveIndex', ArchiveIndex)
  }
} satisfies Theme
