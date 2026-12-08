<template>
  <div class="demo">
    <h3>基础用法 - 拖拽右下角调整大小</h3>
    <CResizable :w="300" :h="200">
      可调整大小的内容区域
    </CResizable>
  </div>
</template>
<script setup lang="ts">
import { CResizable } from '@simple/ui'
</script>
<style scoped lang="less">
.demo { h3 { margin: 16px 0 8px; font-size: 14px; color: #666; } }
</style>