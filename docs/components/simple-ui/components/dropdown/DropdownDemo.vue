<template>
  <div class="demo">
    <h3>基础用法</h3>
    <CDropdown :options="options" @select="onSelect">
      <el-button>悬停/点击菜单</el-button>
    </CDropdown>
    <p class="demo-tip">已选择：{{ selected }}</p>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { CDropdown } from '@simple/ui'

const selected = ref('')

const options = [
  { label: '新建', key: 'new' },
  { label: '重命名', key: 'rename' },
  { type: 'divider', key: 'd1' },
  { label: '删除', key: 'delete' }
]

const onSelect = (key: string) => {
  selected.value = key
}
</script>
<style scoped lang="less">
.demo {
  h3 { margin: 16px 0 8px; font-size: 14px; color: #666; }
  .demo-tip { color: #999; font-size: 12px; }
}
</style>
