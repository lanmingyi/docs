<template>
  <div class="g6-demo">
    <CG6Graph
      :data="graphData"
      :g6-graphic-config="graphicConfig"
    />
  </div>
</template>

<script setup lang="ts">
import { CG6Graph } from '@simple/ui/optional/g6';

const graphData = {
  nodes: [
    { id: 'a', label: '节点 A' },
    { id: 'b', label: '节点 B' },
    { id: 'c', label: '节点 C' },
    { id: 'd', label: '节点 D' }
  ],
  edges: [
    { source: 'a', target: 'b' },
    { source: 'a', target: 'c' },
    { source: 'b', target: 'd' }
  ]
}

// const graphicConfig = {
//   defaultNode: {
//     type: 'rect',
//     size: [120, 40],
//     style: {
//       fill: '#1890ff',
//       stroke: '#096dd9',
//       lineWidth: 2,
//       radius: 6
//     },
//     labelCfg: {
//       style: { fill: '#fff', fontSize: 14 }
//     }
//   }
// }
</script>

<style scoped lang="less">
.g6-demo {
  width: 100%;
  height: 400px;
}
</style>
