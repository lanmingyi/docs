# Drawer 抽屉

从底部滑出的抽屉面板组件。
## 基础用法

::: preview
demo-preview=./DrawerDemo.vue
:::

## API

### Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| title | 标题文字 | `string` | `''` |
| showFooter | 是否显示底部 | `boolean` | `true` |
| modelValue | 是否打开（v-model| `boolean` | 默认|

### Events

| 事件 | 说明 | 参数 |
|------|------|------|
| update:model-value | 展开状态更新| `(visible: boolean)` |
| close | 关闭时触发| 默认|

### Slots

| 名称 | 说明 |
|------|------|
| default | 内容区域 |
| footer | 底部操作区域 |
