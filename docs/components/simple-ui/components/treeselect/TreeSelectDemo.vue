<template>
  <div class="demo">
    <h3>基础用法（树形选择）</h3>
    <div class="row">
      <CTreeSelect
        v-model="value1"
        :data="treeData"
        node-key="value"
        :props="{ label: 'label', children: 'children' }"
        check-strictly
        clearable
        style="width: 260px"
        placeholder="请选择节点"
      />
      <span class="tip">选中值：<b>{{ value1 || '未选择' }}</b></span>
    </div>

    <h3>多选（支持勾选）</h3>
    <div class="row">
      <CTreeSelect
        v-model="value2"
        :data="treeData"
        node-key="value"
        :props="{ label: 'label', children: 'children' }"
        show-checkbox
        multiple
        clearable
        style="width: 300px"
        placeholder="请选择"
      />
    </div>

    <h3>自定义字段</h3>
    <div class="row">
      <CTreeSelect
        v-model="value3"
        :data="customData"
        node-key="code"
        :props="{ value: 'code', label: 'text', children: 'items' }"
        checkable
        check-strictly
        clearable
        style="width: 260px"
        placeholder="按 code 取值"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { CTreeSelect } from '@simple/ui'

const value1 = ref('')
const value2 = ref([])
const value3 = ref('')

const treeData = [
  {
    label: '华东区',
    value: 'east',
    children: [
      { label: '上海', value: 'shanghai' },
      { label: '江苏', value: 'jiangsu' },
      {
        label: '浙江',
        value: 'zhejiang',
        children: [
          { label: '杭州', value: 'hangzhou' },
          { label: '宁波', value: 'ningbo' }
        ]
      }
    ]
  },
  {
    label: '华南区',
    value: 'south',
    children: [
      { label: '广东', value: 'guangdong' },
      { label: '深圳', value: 'shenzhen' }
    ]
  }
]

const customData = [
  {
    code: 'dept',
    text: '组织架构',
    items: [
      { code: 'dept-01', text: '研发部' },
      { code: 'dept-02', text: '市场部' }
    ]
  }
]
</script>
<style scoped lang="less">
.demo {
  h3 { margin: 16px 0 8px; font-size: 14px; color: #666; }
  .row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 12px;
  }
  .tip { color: #909399; font-size: 13px; }
}
</style>