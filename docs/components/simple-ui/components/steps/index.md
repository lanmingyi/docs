# Steps 步骤条

基于 element-plus `el-steps` 封装的竖向步骤条组件，支持自定义步骤列表和激活项。

## 基础用法

::: preview
demo-preview=./StepsDemo.vue
:::

## Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| stepsList | 步骤列表 | `{ path: string; name: string }[]` | 内置 4 步默认值 |
| stepsActive | 激活步骤索引 | `number` | `2` |
