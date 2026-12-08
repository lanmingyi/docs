<template>
  <div class="demo">
    <h3>基础用法</h3>
    <CInputFilter v-model="value" placeholder="搜索..." />
    <p>当前值: {{ value }}</p>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { CInputFilter } from '@simple/ui'
const value = ref('')
</script>
<style scoped lang="less">
.demo { h3 { margin: 16px 0 8px; font-size: 14px; color: #666; } }
</style>