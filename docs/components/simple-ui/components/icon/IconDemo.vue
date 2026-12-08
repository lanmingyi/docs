<template>
  <div class="demo">
    <h3>基础用法</h3>
    <div class="icon-demo">
      <CIcon name="arrowxia" />
      <CIcon name="sousuo" />
      <CIcon name="delete" />
      <CIcon name="jia" />
      <CIcon name="bianji" />
    </div>
  </div>
</template>
<script setup lang="ts">
import { CIcon } from '@simple/ui'
</script>
<style scoped lang="less">
.demo {
  h3 { margin: 16px 0 8px; font-size: 14px; color: #666; }
  .icon-demo {
    display: flex;
    gap: 12px;
    align-items: center;
  }
}
</style>
