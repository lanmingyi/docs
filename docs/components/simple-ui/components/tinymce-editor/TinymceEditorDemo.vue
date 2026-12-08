<template>
  <div class="demo">
    <h3>基础用法</h3>
    <CTinymce v-model="content" />
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { CTinymce } from '@simple/ui/optional/tinymce'
const content = ref('')
</script>
<style scoped lang="less">
.demo { h3 { margin: 16px 0 8px; font-size: 14px; color: #666; } }
</style>