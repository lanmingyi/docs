<template>
  <div class="demo">
    <h3>门户页面设计器</h3>
    <ClientOnly>
      <CPortalDesign
        :menu-data="menuData"
        :json-data="jsonData"
        title="门户页面设计器"
        :show-head="true"
        toolbars-top
        @save="handleSave"
        @close="handleClose"
      />
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { message } from 'ant-design-vue'
import { CPortalDesign } from '@simple/ui/optional/portal-design'
import { basicsList, chartList } from './formItemsConfig'

const baseList: any[] = [...basicsList, ...chartList]

function makeRecord(type: string) {
  const config = baseList.find((item) => item.type === type)
  const record = JSON.parse(JSON.stringify(config || { type }))
  record.type = type
  record.key = `${type}_${new Date().getTime()}`
  record.model = record.key
  return record
}

const menuData = reactive({
  list: [
    { type: 'card' },
    { type: 'miniCard' },
    { type: 'list' },
    { type: 'timeLine' },
    { type: 'calendar' },
    { type: 'weather' },
    { type: 'flowCard' },
    { type: 'pie' },
    { type: 'line' },
    { type: 'bar' },
    {
      type: 'grid',
      columns: [
        { list: [{ type: 'card' }, { type: 'pie' }] },
        { list: [{ type: 'line' }, { type: 'bar' }] }
      ]
    }
  ]
})

const jsonData = reactive({
  list: [
    {
      type: 'grid',
      key: 'grid_1',
      model: 'grid_1',
      options: { design: true, gutters: 24, vgutters: 24 },
      columns: [
        { span: 12, list: [makeRecord('card'), makeRecord('line')] },
        { span: 12, list: [makeRecord('pie'), makeRecord('bar')] }
      ]
    },
    {
      ...makeRecord('weather'),
      type: 'weather'
    },
    {
      ...makeRecord('calendar'),
      type: 'calendar'
    }
  ]
})

function handleSave(data: string) {
  message.success('已保存门户配置')
  console.log('[portal-design] save:', data)
}

function handleClose() {
  console.log('[portal-design] close')
}
</script>

<style scoped lang="less">
.demo {
  h3 {
    margin: 16px 0 8px;
    font-size: 14px;
    color: #666;
  }
}
</style>
