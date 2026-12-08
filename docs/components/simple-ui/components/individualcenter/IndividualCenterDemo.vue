<template>
  <div class="demo">
    <h3>基础用法</h3>
    <CIndividualCenter title="个人中心">
      个人中心内容
    </CIndividualCenter>
  </div>
</template>
<script setup lang="ts">
import { CIndividualCenter } from '@simple/ui'
const handleLogout = () => {
  console.log('退出:', title)
}
</script>
<style scoped lang="less">
.demo {
  h3 { margin: 16px 0 8px; font-size: 14px; color: #666; }
}
</style>