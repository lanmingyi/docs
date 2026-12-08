---
aside: false
pageClass: protal-page
---
<style>
.protal-page .VPContent.has-sidebar{
  padding-right: 0px !important; 
}
</style>
# PortalDesign 门户页面设计器

可视化拖拽式门户页面设计器，支持栅格/标签页布局、卡片、列表、时间轴、日程、天气、待办流程及 ECharts 图表等组件，右侧属性面板可实时配置，并支持预览与配置导出。

## 基础用法

`CPortalDesign` 为管理端设计器，左侧控件面板 + 中间拖拽画布 + 右侧属性面板。

::: preview
demo-preview=./PortalDesignDemo.vue
:::

## Props

### CPortalDesign

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| title | 设计器标题 | `string` | `''` |
| showHead | 是否显示标题栏 | `boolean` | `true` |
| toolbarsTop | 操作栏是否置顶（否则内嵌于内容区） | `boolean` | `false` |
| toolbars | 操作项集合 | `string[]` | `['save','preview','importJson','exportJson','exportCode','reset','close']` |
| showToolbarsText | 操作项是否显示文字 | `boolean` | `false` |
| fields | 左侧面板展示的组件类型 | `string[]` | 全部 |
| hideModel | 是否隐藏 model 配置 | `boolean` | `false` |
| menuData | 已存在页面配置（用于回显左侧面板组件） | `object` | `-` |
| jsonData | 页面配置数据 | `object` | `-` |

### CPortalDesignConsumer

面向使用者的配置界面（`designer="consumer"`），参数与 `CPortalDesign` 一致。

## Events

| 事件 | 说明 | 回调参数 |
|------|------|----------|
| save | 点击保存 | `data: string`（页面配置 JSON 字符串） |
| close | 点击关闭 | `-` |

## Slots

| 名称 | 说明 |
|------|------|
| left-action | 操作栏左侧插槽 |
| right-action | 操作栏右侧插槽 |
