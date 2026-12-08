# Draggable 拖拽面板

可拖拽、可调整大小的模态面板组件。
## 基础用法

::: preview
demo-preview=./DraggableDemo.vue
:::

## API

### Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| isShow | 是否显示 | `boolean` | `true` |
| appendTo | Teleport 目标元素 | `string` | 默认|
| title | 标题 | `string` | `''` |
| allowOut | 是否允许拖出父容器| `boolean` | `false` |
| headerShow | 是否显示头部 | `boolean` | `true` |
| closeShow | 是否显示关闭按钮 | `boolean` | `true` |
| closeIcon | 关闭图标 | `string` | `'c-icon-guanbi'` |
| footerShow | 是否显示底部 | `boolean` | `true` |
| left | 左侧位置 | `number / string` | `0` |
| right | 右侧位置 | `number / string` | `0` |
| top | 顶部位置 | `number / string` | `0` |
| bottom | 底部位置 | `number / string` | `0` |
| w | 宽度 | `number / string` | `20` |
| h | 高度 | `number / string` | `20` |
| classNameHandle | 拖拽句柄类名 | `string` | `'handleResize'` |
| minHeight | 最小高度| `number` | `200` |
| minWidth | 最小宽度| `number` | `200` |
| draggable | 是否可拖动| `boolean` | `true` |
| resizable | 是否可调整大小| `boolean` | `false` |
| headerClassName | 头部类名 | `string` | `''` |
| contentClass | 内容类名 | `string` | `''` |
| contentStyle | 内容样式 | `string` | `''` |
| parent | 父容器选择器| `string` | `''` |
| sureButtonText | 确认按钮文本 | `string` | `'确认'` |
| sureButtonType | 确认按钮类型 | `'primary' / 'default'` | `'primary'` |
| cancelButtonText | 取消按钮文本 | `string` | `'取消'` |
| cancelButtonType | 取消按钮类型 | `'primary' / 'default'` | `'default'` |
| dragElement | 拖拽触发元素选择器元素 | `string / HTMLElement` | 默认|
| leftRestrict | 左边界限制函数| `() => number` | 默认|
| topRestrict | 上边界限制函数| `() => number` | 默认|
| type | 类型 | `'plate' / 'modal'` | `'modal'` |
| stick | 是否启用吸附 | `boolean` | `false` |
| stickDistance | 吸附距离 | `number` | `20` |
| filter | 是否开启毛玻璃 | `boolean` | `true` |
| zIndex | 层级 | `number` | 默认|
| axisXCenter | 水平居中 | `boolean` | `false` |
| axisYCenter | 垂直居中 | `boolean` | `false` |
| background | 背景样式 | `string / object` | `{}` |
| headerStyle | 头部样式 | `string / object` | `{}` |

### Slots

| 插槽 | 说明 |
|------|------|
| 默认| 默认内容 |
| header | 自定义头部|
| footer | 自定义底部|

### Events

| 事件 | 说明 | 参数 |
|------|------|------|
| handle-close | 关闭时触发| `(e: MouseEvent)` |
| handle-sure | 确认时触发| `(e: MouseEvent)` |
| handle-cancel | 取消时触发| `(e: MouseEvent)` |
| handle-drag-start | 拖拽开始时触发 | `(e: MouseEvent)` |
| handle-drag-move | 拖拽移动时触发| `(e: MouseEvent, { top, left })` |
| handle-drag-end | 拖拽结束时触发| `(e: MouseEvent)` |
| close | 关闭时触发| `(e: MouseEvent)` |


# Draggable2 拖拽面板 V2

基于 CSS transform 定位的拖拽面板组件。
## 基础用法

::: preview
demo-preview=./Draggable2Demo.vue
:::

## API

### Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| show | 是否显示 | `boolean` | `true` |
| to | Teleport 目标元素 | `string / HTMLElement` | 默认|
| draggable | 是否可拖动| `boolean` | `false` |
| allowDraggable | 是否允许拖拽（备用） | `boolean` | `false` |
| title | 标题 | `string` | `''` |
| cancelButton | 取消按钮配置 | `{ label, type }` | `{ label: '取消', type: 'default' }` |
| submitButton | 确定按钮配置 | `{ label, type }` | `{ label: '确定', type: 'primary' }` |
| width | 宽度 | `string` | `'100%'` |
| height | 高度 | `string` | `'100%'` |
| footerShow | 是否显示底部 | `boolean` | `true` |
| headerShow | 是否显示头部 | `boolean` | `true` |
| filter | 是否开启毛玻璃 | `boolean` | `false` |
| closeShow | 是否显示关闭按钮 | `boolean` | `true` |
| minWidth | 最小宽度| `string` | `'100px'` |
| minHeight | 最小高度| `string` | `'100px'` |
| handle | 拖拽句柄元素 | `HTMLElement` | `null` |
| zIndex | 层级 | `number` | `null` |
| left | 左侧偏移（transform| `string` | `'0px'` |
| top | 顶部偏移（transform| `string` | `'0px'` |

### Slots

| 插槽 | 说明 |
|------|------|
| 默认| 默认内容 |
| footer | 自定义底部|
| tool | 头部工具栏（右侧|

### Events

| 事件 | 说明 | 参数 |
|------|------|------|
| close | 关闭时触发| `(e: MouseEvent)` |
| submit | 确认时触发| `(e: MouseEvent)` |
| handle-close | 关闭时触发| `(e: MouseEvent)` |
| handle-cancel | 取消时触发| `(e: MouseEvent)` |
| drag-start | 拖拽开始时触发 | `(e: MouseEvent)` |


# Draggable3 拖拽面板 V3

带入场缩放动画的拖拽面板组件。
## 基础用法

::: preview
demo-preview=./Draggable3Demo.vue
:::

## API

### Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| isShow | 是否显示 | `boolean` | `true` |
| appendTo | Teleport 目标元素 | `string` | 默认|
| title | 标题 | `string` | `''` |
| allowOut | 是否允许拖出父容器| `boolean` | `false` |
| headerShow | 是否显示头部 | `boolean` | `true` |
| closeShow | 是否显示关闭按钮 | `boolean` | `true` |
| closeIcon | 关闭图标 | `string` | `'c-icon-guanbi'` |
| footerShow | 是否显示底部 | `boolean` | `true` |
| leftFrom | 入场动画起始 left | `number / string` | `0` |
| topFrom | 入场动画起始 top | `number / string` | `0` |
| left | 左侧位置 | `number / string` | `0` |
| right | 右侧位置 | `number / string` | `0` |
| top | 顶部位置 | `number / string` | `0` |
| bottom | 底部位置 | `number / string` | `0` |
| w | 宽度 | `number / string` | `20` |
| h | 高度 | `number / string` | `20` |
| classNameHandle | 拖拽句柄类名 | `string` | `'handleResize'` |
| minHeight | 最小高度| `number` | `200` |
| minWidth | 最小宽度| `number` | `200` |
| draggable | 是否可拖动| `boolean` | `true` |
| resizable | 是否可调整大小| `boolean` | `false` |
| headerClassName | 头部类名 | `string` | `''` |
| contentClass | 内容类名 | `string` | `''` |
| contentStyle | 内容样式 | `string` | `''` |
| parent | 父容器选择器| `string` | `''` |
| sureButtonText | 确认按钮文本 | `string` | `'确认'` |
| sureButtonType | 确认按钮类型 | `'primary' / 'default'` | `'primary'` |
| cancelButtonText | 取消按钮文本 | `string` | `'取消'` |
| cancelButtonType | 取消按钮类型 | `'primary' / 'default'` | `'default'` |
| dragElement | 拖拽触发元素选择器元素 | `string / HTMLElement` | 默认|
| leftRestrict | 左边界限制函数| `() => number` | 默认|
| topRestrict | 上边界限制函数| `() => number` | 默认|
| type | 类型 | `'plate' / 'modal'` | `'modal'` |
| stick | 是否启用吸附 | `boolean` | `false` |
| stickDistance | 吸附距离 | `number` | `20` |
| filter | 是否开启毛玻璃 | `boolean` | `true` |
| zIndex | 层级 | `number` | 默认|
| axisXCenter | 水平居中 | `boolean` | `false` |
| axisYCenter | 垂直居中 | `boolean` | `false` |

### Slots

| 插槽 | 说明 |
|------|------|
| 默认| 默认内容 |
| header | 自定义头部|
| footer | 自定义底部|

### Events

| 事件 | 说明 | 参数 |
|------|------|------|
| handle-close | 关闭时触发| `(e: MouseEvent)` |
| handle-sure | 确认时触发| `(e: MouseEvent)` |
| handle-cancel | 取消时触发| `(e: MouseEvent)` |
| handle-drag-start | 拖拽开始时触发 | `(e: MouseEvent)` |
| handle-drag-move | 拖拽移动时触发| `(e: MouseEvent, { top, left })` |
| handle-drag-end | 拖拽结束时触发| `(e: MouseEvent)` |
| close | 关闭时触发| `(e: MouseEvent)` |
