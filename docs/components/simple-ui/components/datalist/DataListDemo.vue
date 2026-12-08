<template>
  <div class="demo">
    <CDataList
      ref="dataListRef"
      style="height: 100%"
      :request-fn="mockRequest"
      :default-show-deep="2"
      :is-show-mode="true"
      :show-mode="['tree', 'list', 'card']"
      :render-icon="(row: any) => (row.child?.length ? 'c-icon-wenjianjia' : 'c-icon-wenjian')"
      :render-label="renderLabel"
      :show-checked="true"
      :right-options="rightOptions"
      :blank-right-options="blankRightOptions"
      detail-width="280px"
      default-select-mode="tree"
      @row-click="onRowClick"
      @table-row-dblclick="onDblClick"
      @selection-change="onSelectionChange"
      @right-menu-select="onMenuSelect"
    >
      <el-table-column prop="name" label="姓名" />
      <el-table-column prop="id" label="ID" width="100" />
      <el-table-column prop="type" label="类型" width="100" />
      <el-table-column prop="size" label="大小" width="80" />

      <template #detail>
        <div class="detail-panel" v-if="currentRow">
          <h4 class="detail-title">选中节点</h4>
          <div class="detail-item"><label>ID</label><span>{{ currentRow.id }}</span></div>
          <div class="detail-item"><label>名称</label><span>{{ currentRow.name }}</span></div>
          <div class="detail-item"><label>类型</label><span>{{ currentRow.type }}</span></div>
          <div class="detail-item"><label>大小</label><span>{{ currentRow.size || '-' }}</span></div>
          <div class="detail-item"><label>子节点</label><span>{{ currentRow.child?.length || 0 }} 个</span></div>
          <div class="detail-divider"></div>
          <div class="detail-tip">双击节点进入目录</div>
          <div class="detail-tip">右键显示快捷菜单</div>
        </div>
        <div class="detail-panel" v-else>
          <p class="detail-empty">请选择节点查看详情</p>
        </div>
      </template>
    </CDataList>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { CDataList } from '@simple/ui'
import type { VNode } from 'vue'

interface DataItem {
  id: string
  name: string
  type: string
  size?: string
  child?: DataItem[]
}

const dataListRef = ref()
const currentRow = ref<DataItem>()

const mockData: DataItem[] = [
  {
    id: '1', name: '项目文档', type: '文件夹', size: '--',
    child: [
      { id: '1-1', name: '需求文档.docx', type: '文档', size: '2.3M' },
      { id: '1-2', name: '接口文档.docx', type: '文档', size: '1.8M' },
      {
        id: '1-3', name: '设计图', type: '文件夹', size: '--',
        child: [
          { id: '1-3-1', name: '首页设计.png', type: '图片', size: '4.5M' },
          { id: '1-3-2', name: '列表页设计.png', type: '图片', size: '3.2M' }
        ]
      }
    ]
  },
  {
    id: '2', name: '源代码', type: '文件夹', size: '--',
    child: [
      {
        id: '2-1', name: 'src', type: '文件夹', size: '--',
        child: [
          { id: '2-1-1', name: 'main.ts', type: '源码', size: '12K' },
          { id: '2-1-2', name: 'App.vue', type: '源码', size: '45K' }
        ]
      },
      { id: '2-2', name: 'package.json', type: '配置文件', size: '3K' }
    ]
  },
  { id: '3', name: '压缩包.tar.gz', type: '压缩包', size: '56M' },
  { id: '4', name: '运行日志', type: '文件夹', size: '--',
    child: [
      { id: '4-1', name: 'access.log', type: '日志', size: '128K' },
      { id: '4-2', name: 'error.log', type: '日志', size: '45K' }
    ]
  }
]

const renderLabel = (row: DataItem, mode: string) => {
  if (row.child?.length) {
    return `[文件夹] ${row.name}  (${row.child.length})`
  }
  return row.name
}

const rightOptions = [
  { label: '新建', key: 'new' },
  { label: '重命名', key: 'rename' },
  { type: 'divider' as const, key: 'd1' },
  { label: '删除', key: 'delete' }
]

const blankRightOptions = [
  { label: '刷新', key: 'refresh' },
  { label: '新建文件夹', key: 'new-folder' }
]

const onRowClick = (row: DataItem) => {
  currentRow.value = row
}

const onDblClick = (row: DataItem) => {
  console.log('双击节点:', row.name)
}

const onSelectionChange = (rows: DataItem[]) => {
  console.log('选中:', rows.map(r => r.name))
}

const onMenuSelect = (key: string) => {
  console.log('菜单选择:', key)
}

const mockRequest = ({ row }: any) => {
  const data = row?.child || mockData
  return Promise.resolve({
    success: true,
    code: '200',
    msg: 'ok',
    data
  })
}
</script>

<style scoped lang="less">
.demo {
  height: 400px;
}
.detail-panel {
  padding: 12px;
  font-size: 13px;
}
.detail-title {
  margin: 0 0 10px;
  font-size: 15px;
  font-weight: 600;
}
.detail-item {
  display: flex;
  margin-bottom: 6px;
  line-height: 1.8;
  label {
    width: 50px;
    color: #999;
  }
  span {
    flex: 1;
  }
}
.detail-divider {
  height: 1px;
  background: #eee;
  margin: 10px 0;
}
.detail-tip {
  font-size: 12px;
  color: #aaa;
  line-height: 1.8;
}
.detail-empty {
  color: #999;
  text-align: center;
  padding: 20px;
}
</style>
