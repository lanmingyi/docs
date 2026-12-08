<template>
  <div class="demo">
    <div
      v-for="(item, index) in list"
      :key="item"
      class="drag-wrapper"
      @dragover.prevent
      @drop="onDrop($event, index)"
    >
      <CDragItem :data="item">{{ item }}</CDragItem>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { CDragItem } from '@simple/ui'

const list = ref(['项目 A', '项目 B', '项目 C', '项目 D'])

const onDrop = (e: DragEvent, toIndex: number) => {
  const data = e.dataTransfer?.getData('text/plain')
  const fromIndex = list.value.indexOf(data)
  if (fromIndex === -1) return
  const [removed] = list.value.splice(fromIndex, 1)
  list.value.splice(toIndex, 0, removed)
}
</script>

<style scoped lang="less">
.demo {
  padding: 16px;
}
</style>
