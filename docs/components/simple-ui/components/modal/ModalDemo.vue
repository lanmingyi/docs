<template>
  <div class="demo">
    <h3>基础用法</h3>
    <el-button @click="visible = true">打开弹窗</el-button>
    <CModal
      v-model="visible"
      title="弹窗标题"
      preset="card"
      @handle-cancel="visible = false"
      @handle-close="visible = false"
    >
      弹窗内容
      <template #footer>
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" @click="visible = false">确定</el-button>
      </template>
    </CModal>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { CModal } from '@simple/ui'
const visible = ref(false)
</script>
<style scoped lang="less">
.demo { h3 { margin: 16px 0 8px; font-size: 14px; color: #666; } }
</style>
