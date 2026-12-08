# Gantt 甘特图
甘特图组件有两个版本
| 版本 | 组件。| 渲染方式 | 目录 |
|------|--------|---------|------|
| CSS | `Gantt` | DOM 元素渲染 | `src/` |
| Canvas | `GanttContent` | Canvas 绘制 | `next-src/` |

---

## Gantt（CSS 版）

基于 DOM 元素渲染的甘特图组件，颜色跟随主题自适应
### 基础用法

::: preview
demo-preview=./GanttDemo.vue
:::

### Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| data | 甘特图树形数| `GanttDataOptions[]` | `[]`（必填） |
| startTime | 时间轴开始时| `number / string` | `Date.now()` |
| endTime | 时间轴结束时| `number / string` | `Date.now() + 60000` |
| leftProp | 左侧列配| `{ label: string, field: keyof T }` | `{ label: '名称', field: 'label' }` |
| defaultExpandAll | 是否默认展开所| `boolean` | `false` |
| labelField | 标签字段名或格式化函数| `string / Function` | `'label'` |
| startTimeField | 开始时间字段名 | `string` | `'startTime'` |
| endTimeField | 结束时间字段| `string` | `'endTime'` |
| childrenField | 子数据字段名 | `string` | `'children'` |
| showCurrentTime | 是否显示当前时间| `boolean` | `true` |
| setTimeEvent | 是否设置时间事件 | `boolean` | `true` |
| setMousewheel | 是否启用滚轮缩放 | `boolean` | `true` |
| currentTime | 当前时间 | `number / string` | `Date.now()` |
| min | 最小时| `number` | `Date.now()` |
| max | 最大时| `number` | `Date.now()` |

### Slots

| 插槽 | 说明 | 作用|
|------|------|--------|
| leftHeaderText | 左侧表头文字 | `{ label }` |
| leftTool | 左侧工具| 默认|
| leftIcon | 左侧树节点图| `{ data }` |
| left | 左侧树节点自定义内容 | `{ data }` |
| timeLine | 时间| `{ startTime, endTime }` |
| range | 右侧甘特| `{ data, offset, width, updateRangeFn }` |

### Events

| 事件 | 说明 | 参数 |
|------|------|------|
| update:startTime | 开始时间变| `(time: number)` |
| update:endTime | 结束时间变化 | `(time: number)` |
| update:currentTime | 当前时间变化 | `(time: number)` |
| contextmenu | 右键点击 | `(event: MouseEvent, data)` |
| left-click | 左侧节点点击 | `(event: MouseEvent, data)` |
| update:mousewheel | 滚轮缩放 | `(event: MouseEvent)` |

---

## GanttContent（Canvas 版）

基于 Canvas 绘制的甘特图组件，支持连线、滚动、缩放等功能。
### 基础用法

::: preview
demo-preview=./gantt-timelineDemo.vue
:::

### Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| data | 甘特图树形数| `GanttDataType[]` | `[]`（必填） |
| minTime | 时间轴开始时| `number` | 默认|
| maxTime | 时间轴结束时| `number` | 默认|
| rowHeight | 任务节点高度 | `number` | `24` |
| rowGap | 任务节点间距 | `number` | `6` |
| mode | 模式 | `string` | `'default'` |
| flatMode | 扁平模式 | `string` | `'range'` |
| splitLine | 是否显示分割| `boolean` | `false` |
| connectLine | 是否显示任务连线 | `boolean` | `true` |
| leftRowTextFormat | 左侧树文字格式化 | `Function` | `data => data.label` |
| taskTextFormat | 甘特条文字格式化 | `Function` | `data => data.label` |

### Events

| 事件 | 说明 | 参数 |
|------|------|------|
| node-click | 节点点击 | `(data)` |
| node-dbclick | 节点双击 | `(data)` |

### v-model

| 参数 | 说明 | 类型 |
|------|------|------|
| currentTime | 当前时间 | `number` |
