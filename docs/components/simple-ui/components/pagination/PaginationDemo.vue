<template>
  <div class="demo">
    <h3>基础用法</h3>
    <CPagination :total="100" v-model:current="current" v-model:page-size="pageSize" />
    <p>当前页：{{ current }}，每页条数：{{ pageSize }}</p>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { CPagination } from '@simple/ui'
const current = ref(1)
const pageSize = ref(20)
</script>
<style scoped lang="less">
.demo { h3 { margin: 16px 0 8px; font-size: 14px; color: #666; } }
</style>
