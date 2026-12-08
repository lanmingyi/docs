# DictionarySelect 字典选择

基于数据字典的远程下拉选择组件，通过 `dictionaryCode` 从注入的字典接口拉取选项，支持 v-model 双向绑定与选中标签回传。
## 基础用法

::: preview
demo-preview=./DictionarySelectDemo.vue
:::

> 组件通过 inject 的 `DICTIONARY_QUERY_API_KEY` 获取字典查询接口。实际项目中需在应用根节点 provide 该接口；Demo 中已注入模拟接口演示。

## API

### Attributes

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| modelValue | 选中值（v-model） | `string / array` | `''` |
| dictionaryCode | 字典编码 | `string` | 必填 |
| dictDetailValue | 字典详情过滤值 | `string` | `null` |
| selectLabel | 选中标签文字 | `string` | `''` |

### Events

| 事件 | 说明 | 参数 |
|------|------|------|
| update:modelValue | 值更新 | `(val)` |
| update:selectLabel | 选中标签更新 | `(label: string)` |
| change | 选中值改变 | `(val)` |
| clear | 清空 | `(event)` |

### Provide 注入

| Key | 类型 |
|-----|------|
| DICTIONARY_QUERY_API_KEY | `(params: { dictCode, dictDetailCode }) => Promise<{ success, data }>` |
