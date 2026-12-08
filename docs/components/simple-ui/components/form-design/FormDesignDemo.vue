<template>
  <div class="demo">
    <ClientOnly>
      <KFormDesign
        title="表单设计器"
        :toolbars-top="true"
        @save="handleSave"
        @close="handleClose"
      />
    </ClientOnly>
    <div v-if="savedJson" class="saved-json">
      <a-collapse>
        <a-collapse-panel key="1" header="已保存的表单配置 JSON">
          <pre>{{ savedJson }}</pre>
        </a-collapse-panel>
      </a-collapse>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { message } from 'ant-design-vue'
import { KFormDesign } from '@simple/ui/optional/form-design'

const savedJson = ref('')

function handleSave(data: string) {
  savedJson.value = data
  message.success('已保存表单配置')
  console.log('[form-design] save:', data)
}

function handleClose() {
  console.log('[form-design] close')
}
</script>

<style lang="less">
.demo {
  h3 {
    margin: 16px 0 8px;
    font-size: 14px;
    color: #666;
  }

  // 设计器默认撑满视口，demo 内限制高度
  .form-designer-container-9136076486841527 {
    height: 100vh;
    min-height: 480px;
  }

  .saved-json {
    margin-top: 12px;

    pre {
      max-height: 240px;
      overflow: auto;
      margin: 0;
      padding: 12px;
      background: #f6f6f6;
      font-size: 12px;
      line-height: 1.6;
    }
  }
}
</style>
