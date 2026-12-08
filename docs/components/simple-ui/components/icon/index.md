# Icon 图标

基于 SVG Symbol 的图标组件，支持自定义颜色和尺寸
## 基础用法

::: preview
demo-preview=./IconDemo.vue
:::

## API

### Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| name | 图标名称（去除前缀后的名称| `string` | `''` |
| prefix | SVG Symbol 前缀 | `string` | `'c-icon'` |
| color | 图标颜色 | `string` | `'var(--text-color)'` |
| size | 尺寸，支持预设或自定义值（`20px`| `'small' / 'default' / 'middle' / string` | `'default'` |
