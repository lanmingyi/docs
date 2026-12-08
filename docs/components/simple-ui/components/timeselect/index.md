# TimeSelect 时间选择

数字 + 单位（天/时）组合输入，常用于时长/超时配置。

## Basic Usage

::: preview
demo-preview=./TimeSelectDemo.vue
:::

### Attributes

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| modelValue | 绑定值，格式 `数字-单位` | `string` | `''` |

### Events

| 事件 | 说明 | 参数 |
|------|------|------|
| update:modelValue | 值变化 | `(val: string)` |
| change | 输入或单位变化 | `(val: string, event)` |
