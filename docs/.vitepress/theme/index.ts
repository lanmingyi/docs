import DefaultTheme from 'vitepress/theme'
import { defineComponent, h, onMounted, ref, type App } from 'vue'
import { ElementPlusContainer } from '@vitepress-demo-preview/component'
import '@vitepress-demo-preview/component/dist/style.css'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import Antd from 'ant-design-vue'
import zhCN from 'ant-design-vue/es/locale/zh_CN'
import 'ant-design-vue/dist/reset.css'
// import "../../public/simple-cesium/style.css"
import "@simple/cesium/style.css"
import "@simple/ui/style.css"
// optional 子入口的样式是独立产物，JS 不会自动引入；不引入会导致 bpmn / form-design 等页面样式错乱
import "@simple/ui/optional/index.css"
import "@simple/ui/optional/behavior.css"
import "@simple/ui/optional/bpmn.css"
import "@simple/ui/optional/form-design.css"
import "@simple/ui/optional/g6.css"
import "@simple/ui/optional/gantt.css"
import "@simple/ui/optional/monaco.css"
import "@simple/ui/optional/portal-design.css"
import "@simple/ui/optional/tinymce.css"
import "element-plus/theme-chalk/dark/css-vars.css"
import "./style.css"

function setupImagePreview() {
  const overlay = document.createElement('div')
  overlay.className = 'image-preview-overlay'
  overlay.innerHTML =
    '<div class="image-preview-backdrop"></div>' +
    '<img class="image-preview-img" alt=""/>' +
    '<button class="image-preview-close" aria-label="关闭">&times;</button>'

  const img = overlay.querySelector<HTMLImageElement>('.image-preview-img')!
  const close = () => {
    overlay.classList.remove('open')
    document.body.style.overflow = ''
  }
  const show = (src: string) => {
    img.src = src
    overlay.classList.add('open')
    document.body.style.overflow = 'hidden'
  }

  overlay.addEventListener('click', (e) => {
    const el = e.target as HTMLElement
    if (el === overlay || el.classList.contains('image-preview-backdrop') || el.classList.contains('image-preview-close')) {
      close()
    }
  })

  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement
    const image = target.tagName === 'IMG' ? target : target.closest<HTMLImageElement>('img')
    if (!image || !image.closest('.vp-doc') || image.closest('a')) return
    e.preventDefault()
    show(image.currentSrc || image.src)
  })

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close()
  })

  document.body.appendChild(overlay)
}

/**
 * demo-preview 插件会额外传 suffixName / absolutePath / relativePath，
 * 但 ElementPlusContainer 未声明这几个 props，且根节点是 fragment，
 * Vue 会报 "Extraneous non-props attributes" 警告。
 * 这里显式声明并吞掉这三个属性，demo 渲染逻辑不变。
 */
const DemoPreview = defineComponent({
  name: 'DemoPreview',
  inheritAttrs: false,
  props: {
    suffixName: { type: String, default: '' },
    absolutePath: { type: String, default: '' },
    relativePath: { type: String, default: '' },
  },
  setup(_, { attrs, slots }) {
    // 组件 demo 一律只在浏览器端渲染，避免 SSR 阶段执行 Cesium / monaco 等重依赖
    const mounted = ref(false)
    onMounted(() => {
      mounted.value = true
    })
    return () =>
      mounted.value
        ? h(ElementPlusContainer, attrs, slots)
        : h('div', { style: 'padding: 20px; color: #999;' }, '（Demo 仅在浏览器中加载）')
  },
})

export default {
  extends: DefaultTheme,
  enhanceApp({ app }: { app: App }) {
    app.component('demo-preview', DemoPreview)
    app.use(createPinia())
    app.use(ElementPlus)
    app.use(Antd, { locale: zhCN })
    if (typeof document !== 'undefined' && !import.meta.env.SSR) {
      import('@simple/ui').then((module) => {
        app.use(module.default)
      })
      import('naive-ui').then(({ default: NaiveUI }) => {
        app.use(NaiveUI)
      })
      setupImagePreview()
    }
  }
}
