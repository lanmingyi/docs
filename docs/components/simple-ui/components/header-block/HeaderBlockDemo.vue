<template>
  <div class="demo">
    <h3>基础用法</h3>
    <CHeaderBlock title="页面标题">
      页面内容区域
    </CHeaderBlock>
  </div>
</template>
<script setup lang="ts">
import { CHeaderBlock } from '@simple/ui'
</script>
<style scoped lang="less">
.demo { h3 { margin: 16px 0 8px; font-size: 14px; color: #666; } }
</style>