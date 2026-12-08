# DataList 数据列表

多功能数据列表组件，支持树形、卡片、表格三种展示模式，内置面包屑导航、分页、右键菜单等功能。
## 基础用法

::: preview
demo-preview=./DataListDemo.vue
:::

## API

### Attributes

| 参数 | 说明 | 类型 | 默认值|
|------|------|------|--------|
| request-fn | 查询数据的接口函数| `(opt: RequestFnOption) => PromiseRespOpt` | 默认|
| default-init | 是否自动初始| `boolean` | `true` |
| is-show-mode | 是否显示模式切换按钮 | `boolean` | `true` |
| default-select-mode | 默认显示模式 | `'tree' \| 'list' \| 'card'` | `'tree'` |
| show-mode | 可切换的模式 | `string[]` | `['tree', 'card', 'list']` |
| before-bread-click | 点击面包屑前的拦截回调| `(data: DataListBreadType) => boolean` | `() => true` |
| default-show-deep | 默认展开的层级数 | `number` | `2` |
| default-show-deep-index | 每层默认选中项的索引 | `(dex: number) => number \| DataListBaseData` | `() => 0` |
| key-field | 主键字段名| `string` | `'id'` |
| children-field | 子级数据字段名| `(data) => string` | `() => 'child'` |
| first-bread-id | 第一层面包屑ID | `string` | `'FIRST_BREAD'` |
| first-bread-label | 第一层面包屑的显示名 | `string` | `'标准资源'` |
| table-selection-show | 是否显示表格选择器| `boolean` | `false` |
| columns | 表格列配| `array` | `[]` |
| bread-list | 面包屑数据（受控| `array` | `[]` |
| render-label | 自定义数据文本渲| `(data, mode) => string` | 默认|
| render-status | 自定义状态渲| `(data, mode) => string \| VNode` | 默认|
| render-bread-label | 自定义面包屑文本渲染 | `(data) => string` | 默认|
| render-icon | 自定义图标| `IconImageType \| ((row) => IconImageType)` | `'wenjianjia'` |
| is-back-first | 第一级面包屑是否可点| `boolean` | `false` |
| is-dir | 判断数据项是否为文件| `(data) => boolean` | `() => false` |
| is-leaf | 判断数据项是否为叶子节点 | `(data) => boolean` | `() => true` |
| tree-config | el-tree 额外配置 | `object` | `{}` |
| hide-drop | 是否隐藏拖拽 | `boolean` | `false` |
| nav-width | 左侧导航宽度 | `string` | `'0px'` |
| detail-width | 右侧详情宽度 | `string` | `'336px'` |
| right-options | 右键菜单选项 | `DropdownOption[]` | `[]` |
| blank-right-options | 空白区域右键菜单选项 | `DropdownOption[]` | `[]` |
| show-checked | 是否显示多| `boolean` | `true` |

### Events

| 事件 | 说明 | 参数 |
|------|------|------|
| bread-click | 面包屑点| `(data: DataListBreadType)` |
| row-click | 数据项单击| `(data: T)` |
| table-row-dblclick | 数据项双击| `(data: T)` |
| select-mode-change | 模式切换 | `(mode: string)` |
| handle-drop | 拖拽释放 | `(opt: DropEventOpt)` |
| handle-search | 搜索触发 | `(keyword: string)` |
| change-search | 搜索值变化| `(keyword: string)` |
| contextmenu | 右键点击 | `(data: T)` |
| right-menu-select | 右键菜单选择 | `(value: any)` |
| selection-change | 多选变化| `(data: DataListBaseData[])` |
| update:bread-list | 面包屑更新| `(list: DataListBreadType[])` |
| update:select-mode | 模式更新 | `(mode: string)` |

### Slots

| 插槽 | 说明 |
|------|------|
| nav | 左侧导航区域 |
| detail | 右侧详情区域 |

### Methods

| 方法| 说明 |
|--------|------|
| initDataByDefaultDep | 初始化数|
| updateBreadChildren | 更新面包屑下的子级数|
| updateLastBreadChildrenAuto | 自动刷新最后一层面包屑的数|
| refreshLastDataBread | 刷新最后一层面包屑数据 |
| setFirstBread | 重置第一层面包屑数据 |
| appendBread | 追加面包屑|
| handleRowClick | 手动触发行点|

### 类型定义

```ts
interface DataListBreadType<T = DataListBaseData> {
  name: string
  dex: number
  id?: string
  row?: T
  children?: T[]
}

interface DataListBaseData<T = Record<string, any>> {
  id: string
  name: string
  children?: DataListBaseData<T>[]
  [field: string]: any
}

interface RequestFnOption<T = any> {
  row: T
  index: number
  mode: 'tree' | 'list' | 'card'
  pagination?: { pageNum: number; pageSize: number; total: number }
}
```
