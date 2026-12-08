<template>
  <div class="demo">
    <h3>基础用法</h3>
    <c-button @click="visible = true">打开弹窗</c-button>
    <CModel v-model:visible="visible" title="弹窗标题">
      弹窗内容
    </CModel>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { CModel } from '@simple/ui'
const visible = ref(false)
</script>
<style scoped lang="less">
.demo { h3 { margin: 16px 0 8px; font-size: 14px; color: #666; } }
</style>