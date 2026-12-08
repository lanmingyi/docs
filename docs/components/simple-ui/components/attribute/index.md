# Attribute 属性列表

属性列表组件，用于展示键值对信息，支持只读/编辑模式。

::: preview
demo-preview=./AttributeDemo.vue
:::

## API

### Attribute Attributes

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| label-width | 标签宽度 | `string` | `120px` |
| allow-edit | 是否可编辑 | `boolean` | `false` |
| data | 绑定数据（v-model:data） | `object` | `{}` |

### AttributeItem Attributes

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| label | 标签文本 | `string` | — |
| value | 显示值（优先级高于 prop） | `string / number` | — |
| prop | 数据字段名（配合 data 使用） | `string` | — |

### AttributeItem Slots

| 名称 | 说明 |
|------|------|
| — | 自定义值区域 |
| label | 自定义标签区域 |
