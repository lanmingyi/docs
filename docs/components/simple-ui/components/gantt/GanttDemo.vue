<template>
  <div class="demo">
    <h3>基础用法</h3>
    <CGantt :data="data" style="height:400px" />
  </div>
</template>
<script setup lang="ts">
import { CGantt } from '@simple/ui/optional/gantt'

const now = Date.now()
const HOUR = 3600 * 1000
const DAY = 24 * HOUR

const data = [
  {
    label: '项目启动',
    startTime: now - 2 * DAY,
    endTime: now + DAY,
    expand: true,
    children: [
      { label: '需求调研', startTime: now - 2 * DAY, endTime: now - DAY, expand: true },
      { label: '方案设计', startTime: now - DAY, endTime: now, expand: true },
      {
        label: '开发实施',
        startTime: now,
        endTime: now + 3 * DAY,
        expand: true,
        children: [
          { label: '前端开发', startTime: now, endTime: now + 2 * DAY },
          { label: '后端开发', startTime: now + HOUR, endTime: now + 2 * DAY },
          { label: '联调测试', startTime: now + 2 * DAY, endTime: now + 3 * DAY }
        ]
      },
      { label: '上线部署', startTime: now + 3 * DAY, endTime: now + 4 * DAY }
    ]
  },
  {
    label: '里程碑',
    startTime: now + DAY,
    endTime: now + 2 * DAY
  }
]
</script>
<style scoped lang="less">
.demo { h3 { margin: 16px 0 8px; font-size: 14px; color: #666; } }
</style>
