<template>
  <div class="demo">
    <h3>基础用法</h3>
    <CTable :data="tableData" style="width:100%">
      <CTableColumn prop="name" label="姓名" width="180" />
      <CTableColumn prop="age" label="年龄" width="120" />
      <CTableColumn prop="email" label="邮箱" />
    </CTable>

    <h3>开启排序（多列组合排序）</h3>
    <p class="tip">
      点击列头在 升序/降序/取消 间切换，多个可排序列会组合成一个排序列表。
      <br />
      排序优先级 = 参与顺序：先点的列优先。示例：先点「年龄」再点「姓名」，即先按年龄排，年龄相同再按姓名排。
    </p>
    <CTable
      :data="sortedData"
      :sort-list="sortList"
      style="width:100%"
      @sort-change="onSortChange"
    >
      <CTableColumn prop="name" label="姓名" width="180" sortable />
      <CTableColumn prop="age" label="年龄" width="120" sortable />
      <CTableColumn prop="email" label="邮箱" />
    </CTable>
    <pre class="sort-result">当前排序：{{ JSON.stringify(sortList, null, 2) }}</pre>

    <h3>自定义单元格插槽</h3>
    <CTable :data="tableData" style="width:100%">
      <CTableColumn prop="name" label="姓名" width="180" />
      <CTableColumn prop="age" label="年龄" width="120">
        <template #default="scope">
          <span class="age" :class="{ 'age--danger': scope.row.age > 30 }">
            {{ scope.row.age }} 岁
          </span>
        </template>
      </CTableColumn>
      <CTableColumn prop="email" label="邮箱">
        <template #default="{ row }">
          <a :href="`mailto:${row.email}`">{{ row.email }}</a>
        </template>
      </CTableColumn>
    </CTable>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { CTable, CTableColumn } from '@simple/ui'

const tableData = [
  { name: '张三', age: 28, email: 'zhangsan@example.com' },
  { name: '李四', age: 32, email: 'lisi@example.com' },
  { name: '王五', age: 25, email: 'wangwu@example.com' },
  { name: '赵六', age: 25, email: 'zhaoliu@example.com' },
  { name: '钱七', age: 28, email: 'qianqi@example.com' },
]
// 排序用数据，避免影响基础表格展示
const sortSourceData = [
  { name: '张三', age: 28, email: 'zhangsan@example.com' },
  { name: '李四', age: 32, email: 'lisi@example.com' },
  { name: '王五', age: 25, email: 'wangwu@example.com' },
  { name: '赵六', age: 25, email: 'zhaoliu@example.com' },
  { name: '钱七', age: 28, email: 'qianqi@example.com' },
]

// 列序号(orderName) -> 字段名(prop) 的映射，与 CTableColumn 的声明顺序一致
const columnMap: Record<number, string> = { 0: 'name', 1: 'age', 2: 'email' }

// 排序列表：{ orderName, orderType }，orderType 为 'ASC' / 'DESC' / null
const sortList = ref<{ orderName: number; orderType: string | null }[]>([])
// 真正渲染到表格的数据
const sortedData = ref([...sortSourceData])

const onSortChange = (list: { orderName: number; orderType: string | null }[]) => {
  // list 已被组件内部更新（同一份数组引用），重新按优先级组合排序
  let result = [...sortSourceData]
  // 从最低优先级列开始做稳定排序，保证先点的列（高优先级）最终主导
  for (let i = list.length - 1; i >= 0; i--) {
    const { orderName, orderType } = list[i]
    if (!orderType) continue
    const prop = columnMap[orderName]
    const dir = orderType === 'ASC' ? 1 : -1
    result = result.sort((a, b) => {
      const va = a[prop]
      const vb = b[prop]
      if (va === vb) return 0
      return va > vb ? dir : -dir
    })
  }
  sortedData.value = result
}
</script>
<style scoped lang="less">
.demo {
  h3 { margin: 16px 0 8px; font-size: 14px; color: #666; }
  .tip { margin: 0 0 8px; font-size: 12px; color: #999; }
  .sort-result {
    margin-top: 12px;
    padding: 8px 12px;
    background: #f6f6f6;
    border-radius: 4px;
    font-size: 12px;
    color: #333;
  }
  .age {
    &--danger { color: #f56c6c; font-weight: 600; }
  }
}
</style>