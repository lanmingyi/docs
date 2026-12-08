---
aside: false
pageClass: form-page
---
<style>
.form-page .VPContent.has-sidebar{
  padding-right: 0px !important; 
}
</style>
# FormDesign 表单设计器

可视化拖拽式表单设计器，支持基础控件、布局控件、自定义组件，可导出 JSON / 代码 / 预览 / 一键生成表单页面，配套 `KFormBuild` 用于渲染表单、`KFormPreview` 用于表单预览。

## 基础用法

::: preview
demo-preview=./FormDesignDemo.vue
:::

## KFormDesign

可视化拖拽设计器，左侧控件面板 + 中间画布 + 右侧属性配置。

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| title | 设计器标题 | `string` | `表单设计器` |
| showHead | 是否显示顶部标题栏 | `boolean` | `true` |
| toolbarsTop | 工具栏是否置于顶部（否则位于画布上方） | `boolean` | `false` |
| toolbars | 工具栏按钮集合 | `string[]` | `['save','preview','importJson','exportJson','exportCode','reset','close']` |
| showToolbarsText | 工具栏是否显示文字 | `boolean` | `false` |
| fields | 需要展示的控件类型集合 | `string[]` | 全部 |
| hideModel | 是否隐藏 model 字段配置 | `boolean` | `false` |

### 事件

| 事件 | 说明 | 回调参数 |
|------|------|----------|
| save | 点击保存 | `data: string` 表单配置 JSON 字符串 |
| close | 点击关闭 | `-` |

### 插槽

| 名称 | 说明 |
|------|------|
| left-action | 顶部工具栏左侧扩展 |
| right-action | 顶部工具栏右侧扩展 |

## KFormBuild

根据 KFormDesign 导出的 JSON 渲染实际表单。

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| value | 表单配置 JSON | `object` | `-`（必填） |
| tableName | 表名 | `string` | `-` |
| isMultiForm | 是否多表表单 | `string` | `-` |
| dynamicData | 动态数据 | `object` | `{}` |
| config | 扩展配置 | `object` | `{}` |
| disabled | 是否禁用 | `boolean` | `false` |
| outputString | 输出是否为字符串 | `boolean` | `false` |
| defaultValue | 默认值 | `object` | `{}` |

### 事件

| 事件 | 说明 | 回调参数 |
|------|------|----------|
| submit | 提交表单 | `Promise` |
| change | 表单值变化 | `-` |

### 方法（通过 ref 调用）

| 方法 | 说明 |
|------|------|
| getData | 获取表单数据，返回 `Promise` |
| setData | 回填表单数据 |
| reset | 重置表单 |
| setOptions | 更新字段选项 |
| hide / show | 隐藏 / 显示字段 |
| disable / enable | 禁用 / 启用字段 |

## KFormPreview

表单预览弹窗，内部渲染 KFormBuild 并支持获取数据。

| 方法 | 说明 |
|------|------|
| handleGetDataPromise | 获取数据，返回 `Promise` |

## KFormItem

单个表单项渲染组件，可独立使用或配合 KFormBuild。
