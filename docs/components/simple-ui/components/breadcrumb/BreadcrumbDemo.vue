<template>
  <div class="demo">
    <h3>基础用法（数据驱动，非路由）</h3>
    <div class="crumb-box">
      <CBreadcrumbForProp
        :list="list"
        label-field="name"
        :default-show-deep="2"
        @item-click="handleClick"
      >
        <template #right>
          <el-button size="small" type="primary" text>导出</el-button>
          <el-button size="small" text>刷新</el-button>
        </template>
      </CBreadcrumbForProp>
    </div>

    <h3>深色背景下的样式</h3>
    <div class="crumb-box dark">
      <CBreadcrumbForProp :list="list" label-field="name" />
    </div>

    <p class="tip">
      点击面包屑触发 item-click：
      <b>{{ picked }}</b>
    </p>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { CBreadcrumbForProp } from '@simple/ui'

const list = [
  { name: '首页' },
  { name: '组件库' },
  { name: '数据展示' },
  { name: 'Breadcrumb 面包屑' }
]

const picked = ref('暂无')
const handleClick = (item: any, index: number) => {
  picked.value = `${item.name}（索引 ${index}）`
}
</script>
<style scoped lang="less">
.demo {
  h3 { margin: 16px 0 8px; font-size: 14px; color: #666; }

  .crumb-box {
    border: 1px solid #e4e7ed;
    border-radius: 6px;
    padding: 10px 16px;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    flex-wrap: wrap;

    &.dark {
      background: #1f2937;
      border-color: transparent;
      padding: 14px 16px;
    }
  }

  .tip { color: #909399; font-size: 13px; }
}
</style>