<template>
  <div class="demo">
    <h3>基础用法</h3>
    <CDatePicker v-model="date" style="width:240px" />
    <p style="margin-top:8px">日期：{{ date }}</p>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { CDatePicker } from '@simple/ui'
const date = ref('')
</script>
<style scoped lang="less">
.demo { h3 { margin: 16px 0 8px; font-size: 14px; color: #666; } }
</style>
