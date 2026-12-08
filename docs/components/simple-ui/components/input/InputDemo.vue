<template>
  <div class="demo">
    <h3>attrs 穿透：v-model / placeholder / clearable / 事件</h3>
    <CInput v-model="text" placeholder="请输入内容" clearable style="width: 260px" @input="onInput" @focus="focused = true" @blur="focused = false" />
    <p>输入：{{ text }} ｜ 事件：{{ focused ? 'focus' : 'blur' }}</p>

    <h3>slots 穿透：prepend / append / prefix</h3>
    <CInput v-model="text2" style="width: 300px">
      <template #prepend>http://</template>
      <template #append>@com</template>
    </CInput>
    <p>输入：{{ text2 }}</p>

    <h3>对比：原生 el-input</h3>
    <el-input v-model="nativeText" placeholder="原生 el-input" clearable style="width: 260px" />
    <p>输入：{{ nativeText }}</p>
    <p class="tip">CInput 与 el-input 用法完全一致，attrs/slots 全部透传；额外支持暗色主题（传 class="c-input"）与卸载时自动 blur。</p>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { CInput } from '@simple/ui'

const text = ref('')
const text2 = ref('')
const nativeText = ref('')
const focused = ref(false)
const onInput = () => {}
</script>
<style scoped lang="less">
.demo {
  h3 { margin: 16px 0 8px; font-size: 14px; color: #666; }
  p { margin: 4px 0; font-size: 13px; color: #999; }
  .tip { margin-top: 8px; font-size: 12px; color: #888; }
}
</style>
