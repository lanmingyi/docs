# Pagination 分页

基于 Element Plus 的分页组件。
## 基础用法

::: preview
demo-preview=./PaginationDemo.vue
:::

## API

### Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| pageSizes | 每页显示条目数选项 | `number[]` | `[10,15,20,30,40,50,100]` |
| layout | 分页布局 | `string` | `'total, sizes, prev, pager, next, jumper'` |

其余属性同 `el-pagination`
### Expose

| 方法 | 说明 |
|------|------|
| getSelectInstant | 获取分页实例 |
