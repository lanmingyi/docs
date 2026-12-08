# Button 按钮

常用的操作按钮。
## 基本用法

::: preview
demo-preview=./ButtonDemo.vue
:::

## API

### Attributes

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| type | 按钮类型 | `'default' / 'primary' / 'success' / 'danger'` | `default` |
| size | 尺寸 | `'medium' / 'small' / 'mini'` | `medium` |
| label | 按钮文字 | `string` | `''` |
| disabled | 是否禁用 | `boolean` | `false` |

### Events

| 事件 | 说明 | 参数 |
|------|------|------|
| click | 点击触发 | `(event: MouseEvent)` |
