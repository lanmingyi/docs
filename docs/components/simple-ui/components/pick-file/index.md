# PickFile 文件选择

文件选择器组件，支持多选和接受类型过滤
## 基础用法

::: preview
demo-preview=./PickFileDemo.vue
:::

## API

### Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| modelValue | 已选文件列表（v-model| `File[]` | `[]` |
| label | 按钮文字 | `string` | `'选择'` |
| click | 是否可点击触发| `boolean` | `true` |
| multiple | 是否允许多| `boolean` | `false` |
| accept | 接受的文件类| `string` | 默认|

### Events

| 事件 | 说明 | 参数 |
|------|------|------|
| change | 文件选择变更 | `(files: FileList)` |

### Expose

| 方法 | 说明 |
|------|------|
| handleClick | 手动触发文件选择 |
