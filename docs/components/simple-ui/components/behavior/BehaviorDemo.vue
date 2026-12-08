<template>
  <ClientOnly>
    <CBehavior
      style="height: 600px; border: 1px solid #e4e7ed; border-radius: 4px;"
      left-width="210px"
      right-width="200px"
      :load-nodes="loadNodes"
      v-model="treeData"
    />
    <h3>只读模式</h3>
    <CBehaviorRead
      style="height: 400px; border: 1px solid #e4e7ed; border-radius: 4px;"
      :load-nodes="loadNodes1"
      v-model="treeData1"
    />
  </ClientOnly>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { CBehavior, CBehaviorRead } from '@simple/ui/optional/behavior'

const treeData = ref(JSON.stringify({
  version: '1.0.0',
  scope: 'tree',
  id: 'demo',
  title: '示例',
  root: '',
  nodes: {},
  display: { camera_x: 0, camera_y: 0, camera_z: 1, x: 50, y: 250, }
}))

const loadNodes = async () => {
  return [
    { scope: 'node', name: 'Log', title: '打印日志', category: 'action', color: '#67c23a' },
    { scope: 'node', name: 'Delay', title: '延迟', category: 'action', color: '#e6a23c' },
    { scope: 'node', name: 'HttpRequest', title: 'HTTP请求', category: 'action', color: '#409eff' },
  ]
}

const loadNodes1 = async () => [
  { scope: 'folder', name: 'composite', title: '复合节点' },
  { scope: 'folder', name: 'action',    title: '行为节点' },
  { scope: 'node', name: 'Root',     title: '根节点',   category: 'composite', color: '#909399' },
  { scope: 'node', name: 'Selector', title: '选择器',   category: 'composite', color: '#909399' },
  { scope: 'node', name: 'Sequence', title: '序列节点',  category: 'composite', color: '#909399' },
  { scope: 'node', name: '巡逻',      title: '巡逻',     category: 'action',    color: '#67c23a' },
  { scope: 'node', name: '攻击',      title: '攻击',     category: 'action',    color: '#f56c6c' },
  { scope: 'node', name: '追踪',      title: '追踪目标',  category: 'action',    color: '#e6a23c' },
]
const treeData1 = ref(JSON.stringify({
  version: '0.3.0', scope: 'tree', id: 'demo_tree', title: '怪物AI',
  root: 'sel_001',
  nodes: {
    sel_001: { id: 'sel_001', name: 'Selector', display: { x: 350, y: 200 }, children: ['act_001', 'act_002'] },
    act_001: { id: 'act_001', name: '巡逻', display: { x: 200, y: 380 } },
    act_002: { id: 'act_002', name: '攻击', display: { x: 550, y: 380 } },
  },
  display: { camera_x: 0, camera_y: 0, camera_z: 1, x: 50, y: 50 }
}))
</script>
