<template>
  <div class="demo">
    <h3>基础用法</h3>
    <CFold title="折叠面板">
      <p>折叠面板区域，点击可展开/收起</p>
    </CFold>
  </div>
</template>
<script setup lang="ts">
import { CFold } from '@simple/ui'
</script>
<style scoped lang="less">
.demo { h3 { margin: 16px 0 8px; font-size: 14px; color: #666; } }
</style>
