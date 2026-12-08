# Model 模态框

可配置的模态对话框，支持自定义头部、底部和内容器
## 基础用法

::: preview
demo-preview=./ModelDemo.vue
:::

## API

### Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| visible | 是否可见（支v-model| `boolean` | `false` |
| title | 标题文字 | `string` | `''` |
| width | 宽度 | `number / string` | `'500px'` |
| height | 高度 | `number / string` | `'300px'` |
| zIndex | 层级 | `number` | 默认|
| customClass | 自定class | `string` | `''` |
| appendToBody | 是否追加body | `boolean` | `false` |
| target | 挂载目标 | `string / HTMLElement` | `'body'` |
| headerShow | 是否显示头部 | `boolean` | `true` |
| footerShow | 是否显示底部 | `boolean` | `true` |
| closeShow | 是否显示关闭按钮 | `boolean` | `true` |
| showCancelButton | 是否显示取消按钮 | `boolean` | `true` |
| showConfirmButton | 是否显示确定按钮 | `boolean` | `true` |
| cancelButtonText | 取消按钮文字 | `string` | `'取消'` |
| confirmButtonText | 确定按钮文字 | `string` | `'确定'` |
| cancelButtonClass | 取消按钮 class | `string` | `''` |
| confirmButtonClass | 确定按钮 class | `string` | `''` |
| buttonSize | 按钮尺寸 | `'medium' / 'small'` | `'small'` |

### Events

| 事件 | 说明 | 参数 |
|------|------|------|
| update:visible | 可见性更新| `(visible: boolean)` |
| handle-sure | 点击确定 | `(event: MouseEvent)` |
| handle-cancel | 点击取消 | `(event: MouseEvent)` |
| handle-close | 点击关闭 | `(event: MouseEvent)` |

### Slots

| 名称 | 说明 |
|------|------|
| default | 内容区域 |
| header | 自定义头部|
| footer | 自定义底部|
