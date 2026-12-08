<template>
  <div class="demo">
    <h3>基础用法</h3>
    <div class="icon-img-demo">
      <CIconImg type="caijueguize" />
      <CIconImg type="shujuyuan" />
      <CIconImg type="wenjianjia" />
      <CIconImg type="pdf" />
      <CIconImg type="mp4" />
      <CIconImg type="tree" />
    </div>
  </div>
</template>
<script setup lang="ts">
import { CIconImg } from '@simple/ui'
</script>
<style scoped lang="less">
.demo {
  h3 { margin: 16px 0 8px; font-size: 14px; color: #666; }
  .icon-img-demo {
    display: flex;
    gap: 12px;
    align-items: center;
    flex-wrap: wrap;
  }
}
</style>
