<template>
  <div class="demo">
    <h3>基础用法（内置模拟字典接口）</h3>
    <div class="row">
      <CDictionarySelect
        v-model="value"
        dictionary-code="SEX"
        style="width: 220px"
        @change="handleChange"
        @clear="handleClear"
      />
      <span class="tip">当前选中值：<b>{{ value || '未选择' }}</b></span>
    </div>

    <h3>不同字典编码</h3>
    <div class="row">
      <CDictionarySelect
        v-model="status"
        dictionary-code="STATUS"
        style="width: 220px"
      />
      <span class="tip">状态：<b>{{ status || '未选择' }}</b></span>
    </div>

    <p class="desc">
      组件通过 inject 的字典查询 API 拉取数据，本 Demo 用
      <code>DICTIONARY_QUERY_API_KEY</code> 注入模拟接口，无需真实后端。
    </p>
  </div>
</template>
<script setup lang="ts">
import { ref, provide } from 'vue'
import { CDictionarySelect, DICTIONARY_QUERY_API_KEY } from '@simple/ui'

interface DictItem { id: string; dictDetailName: string; dictDetailValue: string }

const dictData: Record<string, DictItem[]> = {
  SEX: [
    { id: '1', dictDetailName: '男', dictDetailValue: '1' },
    { id: '2', dictDetailName: '女', dictDetailValue: '2' },
    { id: '3', dictDetailName: '保密', dictDetailValue: '3' }
  ],
  STATUS: [
    { id: '1', dictDetailName: '启用', dictDetailValue: '1' },
    { id: '2', dictDetailName: '禁用', dictDetailValue: '2' },
    { id: '3', dictDetailName: '锁定', dictDetailValue: '3' }
  ]
}

provide(DICTIONARY_QUERY_API_KEY, async ({ dictCode }) => {
  return { success: true, data: dictData[dictCode] || [] }
})

const value = ref('')
const status = ref('')

const handleChange = (val: string) => {
  console.log('change:', val)
}
const handleClear = () => {
  console.log('clear')
}
</script>
<style scoped lang="less">
.demo {
  h3 { margin: 16px 0 8px; font-size: 14px; color: #666; }
  .row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 12px;
  }
  .tip { color: #909399; font-size: 13px; }
  .desc {
    color: #909399;
    font-size: 12px;
    code { background: #f5f7fa; padding: 2px 4px; border-radius: 4px; }
  }
}
</style>