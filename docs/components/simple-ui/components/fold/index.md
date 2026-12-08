# Fold 折叠面板

可折叠的内容面板组件。
## 基础用法

::: preview
demo-preview=./FoldDemo.vue
:::

## API

### Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| modelValue | 折叠状态（v-model| `boolean` | `true` |
| title | 标题文字 | `string` | `''` |
| iconPos | 图标位置 | `'left' / 'right'` | `'right'` |
| clickHeaderFold | 点击标题区域是否切换折叠 | `boolean` | `true` |

### Slots

| 插槽 | 说明 |
|------|------|
| 默认| 默认折叠内容 |
| header-title | 自定义标题区|

### Events

| 事件 | 说明 | 参数 |
|------|------|------|
| update:modelValue | 折叠状态变化时触发 | `(value: boolean)` |
