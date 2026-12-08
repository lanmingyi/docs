<template>
  <div class="demo">
    <h3>props 穿透：v-model / min / max / step</h3>
    <CInputNumber v-model="num" :min="1" :max="10" :step="1" />
    <p>值：{{ num }}</p>

    <h3>attrs 穿透：size / controls-position / placeholder</h3>
    <CInputNumber v-model="num2" :min="0" :max="100" controls-position="right" size="large" style="width: 160px" />
    <p>值：{{ num2 }}</p>

    <h3>对比：原生 el-input-number</h3>
    <el-input-number v-model="nativeNum" :min="1" :max="10" :step="1" />
    <p>值：{{ nativeNum }}</p>
    <p class="tip">CInputNumber 与 el-input-number 用法一致，props/attrs 全部透传；额外暴露 getInputIns() 获取内部实例。</p>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { CInputNumber } from '@simple/ui'

const num = ref(5)
const num2 = ref(20)
const nativeNum = ref(5)
</script>
<style scoped lang="less">
.demo {
  h3 { margin: 16px 0 8px; font-size: 14px; color: #666; }
  p { margin: 4px 0; font-size: 13px; color: #999; }
  .tip { margin-top: 8px; font-size: 12px; color: #888; }
}
</style>
