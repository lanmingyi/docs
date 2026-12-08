# Table 表格

基于 Element Plus 的表格组件，支持多级排序
## 基础用法

::: preview
demo-preview=./TableDemo.vue
:::

## API

### Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| resizable | 是否可调整列| `boolean` | `true` |
| sortList | 排序字段列表 | `ColumnSort[]` | `[]` |

### Events

| 事件 | 说明 | 参数 |
|------|------|------|
| sort-change | 排序改变 | `(sortList)` |

### Slots

透传 `el-table` 的所有插槽
### Expose

| 方法 | 说明 |
|------|------|
| tableRef | Element Plus 表格实例引用 |
