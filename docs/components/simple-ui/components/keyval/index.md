# KeyVal 键值列
展示键值对列表，支持自定义标签字段、值字段和插槽
## 基础用法

::: preview
demo-preview=./KeyValDemo.vue
:::

## API

### Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| list | 键值对数据列表 | `KeyValType[]` | `[]` |
| data | 关联数据对象，用于值函数计| `Record<string, any>` | `{}` |
| labelField | 标签字段| `string` | `'title'` |
| valueField | 值字段名 | `string` | `'value'` |
| slotValue | 是否启用值插槽模| `boolean` | `false` |
| border | 是否显示边框 | `boolean` | `true` |

### Slots

| 名称 | 说明 |
|------|------|
| default | 默认值渲染插|
| `[slotName]` | `item.slotName` 匹配的自定义插槽 |
