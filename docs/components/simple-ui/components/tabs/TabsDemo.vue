<template>
  <div class="demo">
    <h3>基础用法</h3>
    <CTabs v-model="activeTab">
      <el-tab-pane label="标签一" name="user">标签一内容</el-tab-pane>
      <el-tab-pane label="标签二" name="config">标签二内容</el-tab-pane>
      <el-tab-pane label="标签三" name="role">标签三内容</el-tab-pane>
    </CTabs>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { CTabs } from '@simple/ui'
const activeTab = ref('user')
</script>
<style scoped lang="less">
.demo { h3 { margin: 16px 0 8px; font-size: 14px; color: #666; } }
</style>
