<template>
  <div class="demo">
    <h3>基础用法</h3>
    <CSelect v-model="value" placeholder="请选择" style="width:240px">
      <el-option label="选项一" value="1" />
      <el-option label="选项二" value="2" />
      <el-option label="选项三" value="3" />
    </CSelect>
    <p style="margin-top:8px">选中：{{ value }}</p>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { CSelect } from '@simple/ui'
const value = ref('')
</script>
<style scoped lang="less">
.demo { h3 { margin: 16px 0 8px; font-size: 14px; color: #666; } }
</style>
