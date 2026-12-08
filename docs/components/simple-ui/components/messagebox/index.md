# MessageBox 消息弹框

函数式调用的消息弹框，支alert / confirm / prompt 三种模式
## 基础用法

::: preview
demo-preview=./MessageBoxDemo.vue
:::

## API

### Methods

| 方法 | 说明 | 返回|
|------|------|--------|
| `alert(message, title?, options?)` | 警告弹框 | `Promise<Action>` |
| `confirm(message, title?, options?)` | 确认弹框 | `Promise<Action>` |
| `prompt(message, title?, options?)` | 输入弹框 | `Promise<{ value: string; action: Action }>` |
| `close()` | 关闭弹框 | `void` |

### Options

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| type | 图标类型 | `'success' / 'info' / 'warning' / 'error' / ''` | `''` |
| message | 消息内容（支HTML/VNode| `string / VNode` | 默认|
| title | 标题 | `string` | `''` |
| showInput | 是否显示输入框（prompt| `boolean` | `false` |
| inputValue | 输入框初始| `string` | `''` |
| inputPattern | 输入校验正则 | `RegExp` | 默认|
| inputPlaceholder | 输入框占位文| `string` | 默认|
| showCancelButton | 是否显示取消按钮 | `boolean` | `false` |
| showConfirmButton | 是否显示确定按钮 | `boolean` | `true` |
| cancelButtonText | 取消按钮文字 | `string` | `'取消'` |
| confirmButtonText | 确定按钮文字 | `string` | `'确定'` |
| dangerouslyUseHTMLString | 是否使用 HTML | `boolean` | `false` |
| beforeClose | 关闭前回| `(action, instance, done) => void` | 默认|
