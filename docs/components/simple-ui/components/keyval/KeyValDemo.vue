<template>
  <div class="demo">
    <h3>基础用法</h3>
    <CKeyVal :list="[{ title: '名称', value: '值' }]" />
  </div>
</template>
<script setup lang="ts">
import { CKeyVal } from '@simple/ui'
</script>
<style scoped lang="less">
.demo { h3 { margin: 16px 0 8px; font-size: 14px; color: #666; } }
</style>