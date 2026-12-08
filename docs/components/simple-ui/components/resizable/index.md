# Resizable 可调整尺寸容器
可拖拽调整宽高的容器组件，包含拖拽手柄
## 基础用法

::: preview
demo-preview=./ResizableDemo.vue
:::

## API

### Resizable Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| handles | 拖拽手柄位置，目前支持 `right` 和 `bottom` | `('right' / 'bottom')[]` | `['right', 'bottom']` |
| w | 初始宽度，数字按 `px` 处理 | `number / string` | - |
| h | 初始高度，数字按 `px` 处理 | `number / string` | - |

### ResizeHandle Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| pos | 手柄位置 | `'bottom' / 'right'` | `'right'` |
| handleWidth | 手柄宽度 | `string` | `'4px'` |
| moveCallback | 拖拽回调 | `(opt: MoveCallbackParam) => void` | 默认|

### Resizable Slots

| 名称 | 说明 |
|------|------|
| default | 需要调整尺寸的内容 |
