<template>
  <div class="demo">
    <h3>基础用法</h3>
    <c-button @click="visible = true">显示遮罩</c-button>
    <CMask v-model:visible="visible" />
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { CMask } from '@simple/ui'
const visible = ref(false)
</script>
<style scoped lang="less">
.demo { h3 { margin: 16px 0 8px; font-size: 14px; color: #666; } }
</style>