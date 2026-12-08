<template>
  <div class="demo">
    <h3>基础用法</h3>
    <button @click="showAlert">Alert</button>
    <button @click="showConfirm">Confirm</button>
    <button @click="showPrompt">Prompt</button>
  </div>
</template>
<script setup lang="ts">
import { CMessageBox } from '@simple/ui'
const showAlert = async () => {
  await CMessageBox.alert('这是一条提示信息', '系统提示')
}
const showConfirm = async () => {
  await CMessageBox.confirm('确定要执行此操作吗？', '操作确认')
}
const showPrompt = async () => {
  await CMessageBox.prompt('请输入您的姓名', '输入提示')
}
</script>
<style scoped lang="less">
.demo { h3 { margin: 16px 0 8px; font-size: 14px; color: #666; } button { margin-right: 8px; } }
</style>
