<template>
  <div class="demo">
    <h3>基础用法</h3>
    <CLink href="https://example.com">链接文本</CLink>
  </div>
</template>
<script setup lang="ts">
import { CLink } from '@simple/ui'
</script>
<style scoped lang="less">
.demo { h3 { margin: 16px 0 8px; font-size: 14px; color: #666; } }
</style>