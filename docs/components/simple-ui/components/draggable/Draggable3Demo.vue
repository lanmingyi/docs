<template>
  <div class="demo">
     <c-button type="primary" @click="visible = true">打开弹窗 V3</c-button>
     <CDraggable3 v-model:isShow="visible" title="拖拽弹窗 V3" :w="600" :h="400" resizable draggable>
       <div class="content">入场动画拖拽弹窗</div>
    </CDraggable3>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { CDraggable3 } from '@simple/ui'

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
