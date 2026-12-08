# HeaderBlock 标题内容器
带标题和分割线的区块容器组件。
## 基础用法

::: preview
demo-preview=./HeaderBlockDemo.vue
:::

## API

### Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| title | 标题文字 | `string` | `''` |
| badgeText | 徽标文字/数字 | `string / number` | 默认|
| hasFooter | 是否显示底部 | `boolean` | `true` |

### Slots

| 名称 | 说明 |
|------|------|
| default | 区块内容区域 |
| subTitle | 标题旁副标题区域 |
| right | 标题右侧操作区域 |
