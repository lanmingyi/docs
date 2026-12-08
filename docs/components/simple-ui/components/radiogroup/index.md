# RadioGroup 单选组

图标式单选按钮组，支持自定义尺寸和选项数据
## 基础用法

::: preview
demo-preview=./RadioGroupDemo.vue
:::

## API

### Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| modelValue | 当前选中值（v-model）| `string` | 默认|
| data | 选项数据 | `{ icon?: string; label?: string; key: string }[]` | 默认三个图标选项 |
| size | 尺寸 | `'default' / 'large'` | `'default'` |

### Events

| 事件 | 说明 | 参数 |
|------|------|------|
| change | 选中值改变| `(key: string)` |
| update:modelValue | 值更新| `(key: string)` |
