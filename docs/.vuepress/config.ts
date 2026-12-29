/**
 * 查看以下文档了解主题配置
 * - @see https://theme-plume.vuejs.press/config/intro/ 配置说明
 * - @see https://theme-plume.vuejs.press/config/theme/ 主题配置项
 *
 * 请注意，对此文件的修改都会重启 vuepress 服务。
 * 部分配置项的更新没有必要重启 vuepress 服务，建议请在 `.vuepress/config.ts` 文件中配置
 *
 * 特别的，请不要在两个配置文件中重复配置相同的项，当前文件的配置项会被覆盖
 */

import { viteBundler } from '@vuepress/bundler-vite'
import { defineUserConfig } from 'vuepress'
import { plumeTheme } from 'vuepress-theme-plume'

export default defineUserConfig({
  base: '/',
  lang: 'zh-CN',
  locales: {
    '/': {
      title: 'HAM Awesome Software',
      lang: 'zh-CN',
      description: '旨在帮助业余无线电爱好者选择好用、免费无广告（或可被屏蔽广告）、开源（含半开源，即有部分源代码）的软件，降低软件筛选与试用成本。',
    },
    '/en/': {
      title: 'HAM Awesome Software',
      lang: 'en-US',
      description: '旨在帮助业余无线电爱好者选择好用、免费无广告（或可被屏蔽广告）、开源（含半开源，即有部分源代码）的软件，降低软件筛选与试用成本。',
    },
  },

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: 'https://theme-plume.vuejs.press/favicon-32x32.png' }],
  ],

  bundler: viteBundler(),
  shouldPrefetch: false,

  theme: plumeTheme(),
})
