<template>
  <div class="demo">
    <h3>基础用法</h3>
    <CHeaderTable>
      <el-table-column prop="name" label="姓名" width="180" />
      <el-table-column prop="age" label="年龄" width="120" />
      <el-table-column prop="email" label="邮箱" />
    </CHeaderTable>
  </div>
</template>
<script setup lang="ts">
import { CHeaderTable } from '@simple/ui'
</script>
<style scoped lang="less">
.demo { h3 { margin: 16px 0 8px; font-size: 14px; color: #666; } }
</style>
