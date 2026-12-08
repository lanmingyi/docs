<template>
  <div class="demo">
    <h3>基础用法</h3>
    <CCloseBlock
      v-for="(item, index) in list"
      :key="item"
      :data="list"
      :index="index"
      :min-length="1"
      title="可关闭区块"
      @close="onClose(item)"
    >
      {{ item }}
    </CCloseBlock>
    <p class="demo-tip">鼠标悬停区块右上角，点击 x 可移除当前项（至少保留 1 项）</p>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { CCloseBlock } from '@simple/ui'

const list = ref(['区块一', '区块二', '区块三'])

const onClose = (item: string) => {
  console.log('关闭:', item)
}
</script>
<style scoped lang="less">
.demo {
  .close-block {
    margin-bottom: 8px;
    width: 200px;
    border: 1px solid #e4e7ed;
  }
  .demo-tip {
    color: #999;
    font-size: 12px;
  }
}
</style>
