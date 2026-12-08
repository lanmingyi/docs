# IconButton 图标按钮

带图标和文字的组合按钮，支持加载状状态
## 基础用法

::: preview
demo-preview=./IconButtonDemo.vue
:::

## API

### Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| size | 尺寸 | `'default' / 'small' / string` | `'default'` |
| icon | 图标 class | `string` | `''` |
| type | 按钮类型 | `string` | `'primary'` |
| disabled | 是否禁用 | `boolean` | `false` |
| innerLoad | 是否启用内置加载状| `boolean` | `false` |

### Events

| 事件 | 说明 | 参数 |
|------|------|------|
| click | 点击触发（innerLoad true 时需调用 done 回调| `(event: MouseEvent, done?: () => void)` |

### Slots

| 名称 | 说明 |
|------|------|
| default | 按钮文字内容 |
| icon | 自定义图标区|
