<template>
  <div class="demo">
     <c-button type="primary" @click="visible = true">打开弹窗 V2</c-button>
     <CDraggable2 v-model:show="visible" title="拖拽弹窗 V2" width="500px" height="300px">
       <div class="content">可拖拽和调整大小的弹窗内容</div>
    </CDraggable2>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { CDraggable2 } from '@simple/ui'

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
