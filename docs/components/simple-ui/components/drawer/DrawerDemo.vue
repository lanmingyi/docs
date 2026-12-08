<template>
  <div class="demo">
    <h3>基础用法</h3>
    <el-button @click="visible = true">打开抽屉</el-button>
    <CDrawer v-model="visible" title="抽屉标题">
      <p>抽屉内容区域</p>
    </CDrawer>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { CDrawer } from '@simple/ui'
const visible = ref(false)
</script>
<style scoped lang="less">
.demo { h3 { margin: 16px 0 8px; font-size: 14px; color: #666; } }
</style>
