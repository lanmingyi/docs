# CDropdown

基于 Element Plus `el-dropdown` 封装的下拉菜单，默认点击触发。

## Basic Usage

::: preview
demo-preview=./DropdownDemo.vue
:::

### Attributes

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| options | 菜单项 | `DropdownOption[]` | `[]` |
| trigger | 触发方式 | `click \| hover \| contextmenu` | `click` |
| 其他 | 透传 `el-dropdown` 全部属性 | - | - |

### Events

| 事件 | 说明 | 参数 |
|------|------|------|
| select | 选中菜单项 | `(key: string \| number, option: DropdownOption)` |

### Slots

| 插槽 | 说明 |
|------|------|
| default | 触发菜单的内容 |
