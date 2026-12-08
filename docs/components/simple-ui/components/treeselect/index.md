# TreeSelect 树形选择

基于 `el-tree-select` 的树形下拉选择组件，支持单选、多选勾选、自定义字段映射。
## 基础用法

::: preview
demo-preview=./TreeSelectDemo.vue
:::

## API

支持 `el-tree-select` 的全部属性（data、props、node-key、show-checkbox、multiple、check-strictly 等），透传给内部组件。

| 参数 | 说明 | 类型 |
|------|------|------|
| data | 树形数据 | `TreeOption[]` |
| props | 字段映射（label/children/value） | `object` |
| node-key | 节点唯一标识字段 | `string` |
| show-checkbox | 是否显示勾选框 | `boolean` |
| check-strictly | 父子节点是否不联动 | `boolean` |
| multiple | 是否多选 | `boolean` |

### Expose

| 方法 | 说明 |
|------|------|
| treeRef | el-tree-select 实例引用 |
