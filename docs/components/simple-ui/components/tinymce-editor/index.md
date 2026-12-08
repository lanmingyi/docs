# Tinymce 富文本编辑器

基于 TinyMCE 的富文本编辑器组件。
## 基础用法

<!-- ::: preview
demo-preview=./TinymceEditorDemo.vue
::: -->

## API

### Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| modelValue | 编辑器内容（v-model| `string` | 默认|
| theme | 是否启用主题样式 | `boolean` | `false` |
| toolbar | 工具栏配| `string` | 默认完整工具|
| menubar | 菜单栏配| `boolean / string` | `'file edit insert format table'` |
| height | 高度 | `string` | `'100%'` |
| id | 编辑id | `string / number` | `'myTinymce'` |
| color | 文字颜色 | `string` | `'#fff'` |
| readonly | 是否只读 | `boolean` | `false` |
