<template>
  <div class="demo">
    <h3>基础用法</h3>
    <CSplit style="height:150px;border:1px solid #ccc">
      <div style="flex:1;padding:16px;background:rgba(0,0,0,0.05)">面板 A</div>
      <div style="flex:1;padding:16px;background:rgba(0,0,0,0.02)">面板 B</div>
    </CSplit>
  </div>
</template>
<script setup lang="ts">
import { CSplit } from '@simple/ui'
</script>
<style scoped lang="less">
.demo { h3 { margin: 16px 0 8px; font-size: 14px; color: #666; } }
</style>
