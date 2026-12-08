# Modal 弹窗

基于 Element Plus `el-dialog` 封装的弹窗组件，支持 `dialog` / `card` 两种预设，内置取消/确定按钮。

## 基础用法

::: preview
demo-preview=./ModalDemo.vue
:::

## Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| title | 标题 | `string` | `''` |
| preset | 预设（dialog / card） | `string` | `dialog` |
| loading | 按钮加载态 | `boolean` | `false` |
| footerShow | 是否显示底部按钮 | `boolean` | `true` |
| modelValue | 是否显示（v-model） | `boolean` | `false` |

## Events

| 事件 | 说明 | 参数 |
|------|------|------|
| handle-cancel | 点击取消 | `(e: MouseEvent)` |
| handle-close | 关闭 | `(e: MouseEvent)` |
| handle-sure | 点击确定 | `(e: MouseEvent)` |
