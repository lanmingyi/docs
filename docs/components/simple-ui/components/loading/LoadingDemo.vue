<template>
  <div class="demo">
    <h3>指令方式</h3>
    <div v-c-loading="loading" style="width:200px;height:100px;border:1px solid #ccc">内容区域</div>
    <button @click="loading = !loading">切换加载</button>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
// v-c-loading directive is registered globally in docs theme
const loading = ref(true)
</script>
<style scoped lang="less">
.demo { h3 { margin: 16px 0 8px; font-size: 14px; color: #666; } }
</style>
