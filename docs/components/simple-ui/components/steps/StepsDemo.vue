<template>
  <div class="demo">
    <h3>基础用法</h3>
    <CSteps :steps-list="steps" :steps-active="2" />
  </div>
</template>
<script setup lang="ts">
import { CSteps } from '@simple/ui'

const steps = [
  { path: '/step-1', name: '实验设计' },
  { path: '/step-2', name: '实验准备' },
  { path: '/step-3', name: '实验实施' },
  { path: '/step-4', name: '实验评估' }
]
</script>
<style scoped lang="less">
.demo { h3 { margin: 16px 0 8px; font-size: 14px; color: #666; } }
</style>
