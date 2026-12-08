import { defineConfig } from 'vitepress'
import { resolve } from 'path'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'url'
import { componentPreview, containerPreview } from '@vitepress-demo-preview/plugin'
import { viteExternalsPlugin } from 'vite-plugin-externals'
import cesium from 'vite-plugin-cesium'
import type { Plugin } from 'vite'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

function ssrStubCesiumNavigation(): Plugin {
  let isSSR = false
  return {
    name: 'ssr-stub-cesium-navigation',
    enforce: 'pre',
    configResolved(config) {
      isSSR = !!(config as any).build.ssr
    },
    resolveId(source: string) {
      if (source === 'cesium-navigation-es6' && isSSR) {
        return '\0stub:cesium-navigation-es6'
      }
    },
    load(id: string) {
      if (id === '\0stub:cesium-navigation-es6') {
        return 'export default function CesiumNavigation() {}'
      }
    }
  }
}

// 组件文档由 components 仓库同步而来，SSR 阶段必须 stub 掉纯浏览器依赖
function ssrStubHeavyLibs(): Plugin {
  let isSSR = false
  const stubs = [
    'behavior3js',
    'bpmn-js',
    'bpmn-js-token-simulation',
    'diagram-js',
    'monaco-editor',
    '@antv/g6',
    '@antv/g6-core',
    '@antv/g-base',
    '@tinymce/tinymce-vue',
    'tinymce',
    'echarts',
  ]
  return {
    name: 'ssr-stub-heavy-libs',
    enforce: 'pre',
    configResolved(config) {
      isSSR = !!(config as any).build?.ssr && config.command === 'build'
      if (isSSR && typeof globalThis !== 'undefined') {
        const StubBase = class StubBase {}
        const makeProxy = () =>
          new Proxy(StubBase, {
            get(target, key) {
              if (key === 'prototype') return StubBase.prototype
              return makeProxy()
            },
            apply: () => new StubBase(),
            construct: () => new StubBase(),
          })
        if (!('createjs' in globalThis)) (globalThis as any).createjs = makeProxy()
        if (!('tine' in globalThis)) (globalThis as any).tine = makeProxy()
        if (!('b3' in globalThis)) (globalThis as any).b3 = makeProxy()
      }
    },
    resolveId(source: string, importer: string, options: any) {
      if (isSSR && options?.ssr && stubs.some((s) => source === s || source.startsWith(s + '/'))) {
        return resolve(__dirname, 'theme/ssr-heavy.cjs')
      }
    },
  }
}

// 组件侧边栏与 components 仓库共用同一份 sidebar.json（由 sync:docs 同步）
// 注意：sidebar.json 变化不会触发 VitePress 热重启，同步后需重启 dev server
const UI_SIDEBAR_FILE = resolve(__dirname, '../components/simple-ui/sidebar.json')
const UI_COMPONENTS_DIR = resolve(__dirname, '../components/simple-ui/components')

type SidebarGroup = { text: string; items: { text: string; dir: string }[] }

function readSidebarData(): SidebarGroup[] | null {
  if (!existsSync(UI_SIDEBAR_FILE)) return null
  try {
    return JSON.parse(readFileSync(UI_SIDEBAR_FILE, 'utf8')) as SidebarGroup[]
  } catch {
    return null
  }
}

function firstHeading(file: string): string | null {
  try {
    const match = readFileSync(file, 'utf8').match(/^#\s+(.+)$/m)
    return match ? match[1].trim() : null
  } catch {
    return null
  }
}

function uiSidebar() {
  const data = readSidebarData()

  if (data) {
    return data
      .map((group) => ({
        text: group.text,
        items: group.items
          .filter((item) => existsSync(resolve(UI_COMPONENTS_DIR, item.dir, 'index.md')))
          .map((item) => ({
            text: item.text,
            link: `/components/simple-ui/components/${item.dir}`,
          })),
      }))
      .filter((group) => group.items.length)
  }

  // 兜底：尚未同步 sidebar.json 时扫描目录，保证本地也能启动
  if (!existsSync(UI_COMPONENTS_DIR)) return []
  const items = readdirSync(UI_COMPONENTS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(resolve(UI_COMPONENTS_DIR, entry.name, 'index.md')))
    .map((entry) => ({
      text: firstHeading(resolve(UI_COMPONENTS_DIR, entry.name, 'index.md')) || entry.name,
      link: `/components/simple-ui/components/${entry.name}`,
    }))
    .sort((a, b) => a.text.localeCompare(b.text, 'zh-Hans-CN'))

  return items.length ? [{ text: '组件', items }] : []
}

// 组件文档页面统一使用 <name>/index.md，Vite 开发态请求 <name>.md 时补成 index.md
function vitepressIndexMd(): Plugin {
  return {
    name: 'vitepress-index-md',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url
        if (!url) return next()

        const [pathname, search] = url.split('?')
        if (!pathname.endsWith('.md')) return next()

        const base = server.config.base
        const relativePath = pathname.startsWith(base)
          ? pathname.slice(base.length)
          : pathname.replace(/^\//, '')
        const filePath = resolve(server.config.root, relativePath)

        if (existsSync(filePath)) return next()

        const indexPath = filePath.replace(/\.md$/, '')
        if (!existsSync(resolve(indexPath, 'index.md'))) return next()

        req.url = `${pathname.replace(/\.md$/, '/index.md')}${search ? `?${search}` : ''}`
        next()
      })
    },
  }
}

export default defineConfig({
  base: '/docs/',
  title: '文档',
  description: '',
  head: [
    ['link', { rel: 'stylesheet', href: '/docs/cesium/Widgets/widgets.css' }],
  ],
  vite: {
    resolve: {
      alias: [
        { find: /^@simple\/cesium$/, replacement: resolve(__dirname, '../public/simple/cesium/dist') },
        { find: /^@simple\/cesium\/(.*)$/, replacement: resolve(__dirname, '../public/simple/cesium/dist/$1') },
        { find: /^@simple\/ui$/, replacement: resolve(__dirname, '../public/simple/ui/dist') },
        { find: /^@simple\/ui\//, replacement: resolve(__dirname, '../public/simple/ui/dist') + '/' },
      ]
    },
    server: {
      port: 50000,
      host: true,
      fs: { allow: ['..', '../..'] }
    },
    define: {
      'CESIUM_BASE_URL': JSON.stringify('/docs/cesium/'),
    },
    plugins: [
      vitepressIndexMd(),
      ssrStubHeavyLibs(),
      ssrStubCesiumNavigation(),
      process.env.NODE_ENV !== 'production' ? cesium() : undefined,
      // cesium({ rebuildCesium: true }),
    ].filter(Boolean),
    optimizeDeps: {
      include: [
        'cesium',
        'cesium-navigation-es6',
        '@turf/turf',
        'proj4',
        'satellite.js',
        '@vueuse/core',
        'dayjs',
        'moment',
        'lodash.pick',
        'bpmn-js',
        'bpmn-js/lib/Modeler',
        'bpmn-js-token-simulation',
        'diagram-js',
        'diagram-js-direct-editing',
        'inherits-browser',
        'echarts',
        'vuedraggable',
        '@antv/g6',
        'element-plus',
        '@element-plus/icons-vue',
        'naive-ui',
        'vueuc',
        'vooks',
        'scroll-into-view-if-needed',
        'compute-scroll-into-view',
        'ant-design-vue',
        'ant-design-vue/lib/locale/zh_CN',
        'ant-design-vue/locale/zh_CN',
        '@ant-design/icons-vue',
        '@ant-design/icons-svg',
      ],
    },
    ssr: {
      // external: ['cesium'], 
      noExternal: ['pinia', 'naive-ui', 'vueuc', 'vooks', 'scroll-into-view-if-needed', 'compute-scroll-into-view', 'ant-design-vue', '@ant-design/icons-vue', '@ant-design/icons-svg', 'bpmn-js', 'bpmn-js-token-simulation', 'diagram-js', 'diagram-js-direct-editing', 'inherits-browser'],
    },
  },
  markdown: {
    config(md: any) {
      md.use(componentPreview)
      md.use(containerPreview)
    }
  },
  themeConfig: {
    docFooter: { prev: '上一篇', next: '下一篇' },
    nav: [
      { text: '首页', link: '/' },
      { text: '项目', link: '/projects/iviz-3d/' },
      { text: 'Cesium', link: '/components/simple-cesium/' },
      { text: 'UI组件', link: '/components/simple-ui/' },
      { text: '量化交易', link: '/projects/quantitative-trading/' },
    ],
    sidebar: {
      '/projects/': [
        {
          text: '信息可视化-3d', collapsed: false, items: [
            { text: '项目概述', link: '/projects/iviz-3d/' },
          ]
        },
        {
          text: '任务平台', collapsed: false, items: [
            { text: '项目概述', link: '/projects/task-platform/' },
            { text: '移动端', link: '/projects/task-platform/part1-mobile' },
            { text: '管理端', link: '/projects/task-platform/part2-admin' }
          ]
        },
        {
          text: '虚拟仿真实验教学平台', collapsed: false, items: [
            { text: '项目概述', link: '/projects/vsimet-platform/' },
            { text: '学生端', link: '/projects/vsimet-platform/student' },
            { text: '管理端', link: '/projects/vsimet-platform/admin' },
            { text: '智慧教室H5', link: '/projects/vsimet-platform/h5' }
          ]
        },
        {
          text: '量化交易平台', collapsed: false, items: [
            { text: '在线演示', link: '/projects/quantitative-trading/' },
          ]
        }
      ],
      '/components/simple-cesium/': [
        {
          text: 'Simple Cesium', items: [
            { text: '组件', link: '/components/simple-cesium/guide/components' },
            { text: 'Core', link: '/components/simple-cesium/guide/core' },
            { text: 'Hooks', link: '/components/simple-cesium/guide/hooks' },
            { text: 'Utils', link: '/components/simple-cesium/guide/utils' },
            { text: 'Extensions', link: '/components/simple-cesium/guide/extensions' },
            { text: 'ViewModel', link: '/components/simple-cesium/guide/view-model' },
          ]
        },
      ],
      '/components/simple-ui/': [
        ...uiSidebar(),
      ],
    }
  }
})
