# CloseBlock 可关闭区
悬停时显示关闭按钮，用于可删除的列表项容器
## 基础用法

::: preview
demo-preview=./CloseBlockDemo.vue
:::

## API

### Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| data | 数据数组（删除时splice| `array` | `[]` |
| index | 当前项索| `number` | 默认|
| min-length | 最小保留数量，低于此值不允许删除 | `number` | 默认|
| can-closed | 是否可关| `boolean` | `true` |

### Events

| 事件 | 说明 | 参数 |
|------|------|------|
| close | 删除后触发| 默认|

### Slots

| 插槽 | 说明 |
|------|------|
| 默认| 默认内容 |
