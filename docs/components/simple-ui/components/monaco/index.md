# Monaco 代码编辑
基于 Monaco Editor（VS Code 同款内核）的代码编辑器组件，支持 JSON / HTML / JavaScript / TypeScript 语法高亮，通过 `v-model` 双向绑定，JSON 内容自动格式化。
## 基础用法

<!-- ::: preview
demo-preview=./MonacoDemo.vue
::: -->

- **JSON 自动格式化**：内容为合法 JSON 时，以 2 空格缩进格式化展示
- **语言切换**：json / javascript / typescript / html 实时切换语法高亮
- **只读模式**：通过 `readonly` 开启，仅展示不可编辑
- **双向绑定**：编辑器输入实时回写 `modelValue`

## API

### Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| modelValue | 编辑器内容（v-model| `string` | 默认|
| language | 语言 | `'json' / 'html' / 'javascript' / 'typescript'` | `'json'` |
| readonly | 是否只读 | `boolean` | `false` |
