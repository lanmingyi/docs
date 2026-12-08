<template>
  <div class="demo">
    <h3>基础用法</h3>
    <CTimeSelect v-model="value" @change="onChange" />
    <p class="demo-tip">当前值：{{ value || '未选择' }}</p>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { CTimeSelect } from '@simple/ui'

const value = ref('12-h')

const onChange = (val: string) => {
  console.log('change:', val)
}
</script>
<style scoped lang="less">
.demo {
  width: 260px;
  h3 { margin: 16px 0 8px; font-size: 14px; color: #666; }
  .demo-tip { color: #999; font-size: 12px; }
}
</style>
