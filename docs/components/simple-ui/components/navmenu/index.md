# NavMenu 侧边菜单

可折叠的侧边导航菜单组件，带自定义 SVG 顶部/左侧装饰，支持多级子菜单。
> 注意：组件内部使用 `vue-router`，需在路由环境（VitePress / 应用）中使用。

## 基础用法

::: preview
demo-preview=./NavMenuDemo.vue
:::

## API

### Attributes

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| menuList | 菜单数据列表 | `MenuTableList[]` | 必填 |

### Events

| 事件 | 说明 | 参数 |
|------|------|------|
| change | 折叠状态改变 | `(collapse: boolean)` |

### 数据格式

```ts
interface MenuTableList {
  id: string
  pid: string
  name: string
  routePath: string
  component: string
  meta: { title: string; icon: string }
  children?: MenuTableList[]
}
```
