<template>
  <div class="demo">
    <h3>基础用法</h3>
    <CCard title="卡片标题">
      卡片内容区域
    </CCard>

    <h3>自定义内容</h3>
    <CCard>
      <template #header>
        <div class="custom-header">
          <el-tag>自定义</el-tag>
          <span>卡片标题</span>
        </div>
      </template>
      卡片内容
    </CCard>
  </div>
</template>

<script setup lang="ts">
import { CCard } from '@simple/ui'
</script>

<style scoped lang="less">
.demo {
  h3 { margin: 16px 0 8px; font-size: 14px; color: #666; }
}
.custom-header {
  display: flex; align-items: center; gap: 8px;
}
</style>
