<template>
  <div class="demo">
    <h3>基础用法</h3>
    <CRadioGroup v-model="value" :data="options" />
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { CRadioGroup } from '@simple/ui'
const value = ref('tree')
const options = [
  { key: 'tree', label: '平铺', icon: 'c-icon-fenlan' },
  { key: 'card', label: '卡片', icon: 'c-icon-kapian' },
  { key: 'list', label: '列表', icon: 'c-icon-liebiao' }
]
</script>
<style scoped lang="less">
.demo { h3 { margin: 16px 0 8px; font-size: 14px; color: #666; } }
</style>