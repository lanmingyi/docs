<template>
  <div class="demo">
     <c-button type="primary" @click="visible = true">打开弹窗</c-button>
     <CDraggable v-model:isShow="visible" title="拖拽弹窗" :w="600" :h="400" resizable draggable>
       <div class="content">可拖拽和调整大小的弹窗内容</div>
    </CDraggable>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { CDraggable } from '@simple/ui'

const visible = ref(false)
</script>

<style scoped lang="less">
.demo {
  position: relative;
  height: 300px;
}
.content {
  padding: 16px;
  color: #ccc;
}
</style>
