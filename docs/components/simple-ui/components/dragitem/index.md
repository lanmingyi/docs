# DragItem 拖拽列表
带拖拽图标的列表项容器组件。
## 基础用法

::: preview
demo-preview=./DragItemDemo.vue
:::

## API

### Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| data | 拖拽携带的数据，drop 时通过 `dataTransfer.getData('text/plain')` 读取 | `string / number / object` | 默认|

### Slots

| 插槽 | 说明 |
|------|------|
| 默认| 默认内容 |

### Events

| 事件 | 说明 | 参数 |
|------|------|------|
| 默认| 无事| 默认|
