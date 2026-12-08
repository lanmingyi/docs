# InputFilter 输入过滤

带搜索建议和高级筛选按钮的输入框组件。
## 基础用法

::: preview
demo-preview=./InputFilterDemo.vue
:::

## API

### Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| prop | 输入值（支持 v-model| `string` | 默认|
| hideFilter | 是否隐藏高级筛选按| `boolean` | `false` |
| hideInput | 是否隐藏输入| `boolean` | `false` |
| lengthLimit | 输入字符长度限制 | `number` | `50` |
| placeholder | 输入框占位文| `string` | `'请输入关键字'` |

### Events

| 事件 | 说明 | 参数 |
|------|------|------|
| update:prop | 输入值更新| `(val: string)` |
| handleSearch | 搜索触发（带防抖 500ms| `(val: string)` |
| change | 高级筛选按钮切| `(visible: boolean)` |

### Expose

| 方法 | 说明 |
|------|------|
| handleFilter | 手动切换高级筛选面|
