# G6Graph 图谱

基于 G6 的图谱可视化组件，支持自定义节点、边样式，内置拖拽、缩放、选中等交互
## 基础用法

使用前需通过 `beforeInit` 注册自定义节点类型。图谱数据通过 `data` prop 传入

::: preview
demo-preview=./g6-graph.vue
:::

## API

### Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| data | 图谱数据（节点和边） | `object` | `{}` |
| g6-graphic-config | G6 Graph 额外配置，会与默认配置合| `Partial<GraphOptions>` | 默认|
| before-init | 图表初始化前回调，用于注册自定义节点/| `Function` | 默认|
| after-init | 图表初始化后回调，参数为 G6 Graph 实例 | `(graphic: Graph) => void` | 默认|

### Methods

| 方法| 说明 |
|--------|------|
| getData | 获取当前图谱数据 |
| instance | G6 Graph 实例引用 |

### 数据格式

```ts
interface GraphData {
  nodes: {
    id: string
    label?: string
    [key: string]: any
  }[]
  edges: {
    source: string
    target: string
    [key: string]: any
  }[]
}
```

## 默认行为

| 交互 | 说明 |
|------|------|
| 拖拽画布 | `drag-canvas` |
| 缩放画布 | `zoom-canvas` |
| 拖拽节点 | `drag-node` |
| 点击选中 | `click-select` |

