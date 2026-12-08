<template>
  <div class="demo">
    <h3>基础用法</h3>
    <CSwitch v-model="checked" />
    <p>开关状态：{{ checked }}</p>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { CSwitch } from '@simple/ui'
const checked = ref(false)
</script>
<style scoped lang="less">
.demo { h3 { margin: 16px 0 8px; font-size: 14px; color: #666; } }
</style>
