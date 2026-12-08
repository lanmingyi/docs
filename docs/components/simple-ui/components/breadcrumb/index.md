# Breadcrumb 面包屑

基于 `el-breadcrumb` 的面包屑导航组件，提供两种形态：
- `CBreadcrumb`：基于路由 `matched` 自动生成
- `CBreadcrumbForProp`：通过 `list` 传入数据（推荐，不依赖路由）
## 基础用法

::: preview
demo-preview=./BreadcrumbDemo.vue
:::

## API

### Attributes（CBreadcrumbForProp）

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| list | 面包屑数据 | `any[]` | `[]` |
| labelField | 显示文本字段 | `string` | `'name'` |
| defaultShowDeep | 选中高亮层级 | `number` | `0` |

### Events

| 事件 | 说明 | 参数 |
|------|------|------|
| item-click | 点击面包屑项 | `(item, index)` |

### Slots

| 名称 | 说明 |
|------|------|
| right | 面包屑右侧操作区 |
