# Loading 加载

指令式加载组件，支持指令和函数式调用
## 基础用法

::: preview
demo-preview=./LoadingDemo.vue
:::

## API

### Directive

| 指令 | 说明 |
|------|------|
| `v-c-loading` | 绑定布尔值或 `LoadingOptions` 控制加载状|

### Options

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| text | 加载提示文字 | `string` | `''` |
| background | 遮罩背景| `string` | `''` |
| customClass | 自定class | `string` | `''` |
| fullscreen | 是否全屏 | `boolean` | `false` |
| lock | 是否锁定滚动 | `boolean` | `false` |
| target | 目标元素 | `HTMLElement / string` | 默认|

### Service

```ts
import { Loading } from '@simple/ui'
const instance = Loading({ text: '加载..', fullscreen: true })
instance.close()
```
