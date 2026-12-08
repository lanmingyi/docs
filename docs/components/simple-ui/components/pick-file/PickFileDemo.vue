<template>
  <div class="demo">
    <h3>基础用法</h3>
    <div class="row">
      <CPickFile label="📁 选择文件" @change="handleChange" />
      <span class="hint">点击文字打开系统文件选择器</span>
    </div>

    <h3>多选文件</h3>
    <div class="row">
      <CPickFile label="📁 选择多个文件" multiple @change="handleChange" />
    </div>

    <h3>限定类型（仅图片）</h3>
    <div class="row">
      <CPickFile label="📁 选择图片" accept="image/*" multiple @change="handleChange" />
    </div>

    <h3>已选文件（{{ files.length }} 个）</h3>
    <ul class="file-list">
      <li v-for="(file, index) in files" :key="`${file.name}-${index}`">
        <span class="file-name">{{ file.name }}</span>
        <span class="file-size">{{ formatSize(file.size) }}</span>
        <el-button size="small" type="danger" text @click="removeFile(index)">移除</el-button>
      </li>
      <li v-if="!files.length" class="empty">尚未选择文件</li>
    </ul>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { CPickFile } from '@simple/ui'

const files = ref<File[]>([])

const handleChange = (list: FileList) => {
  files.value.push(...Array.from(list))
}

const removeFile = (index: number) => {
  files.value.splice(index, 1)
}

const formatSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}
</script>
<style scoped lang="less">
.demo {
  font-size: 13px;
  h3 { margin: 16px 0 8px; font-size: 14px; color: #666; }

  .row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 8px;
  }

  .hint {
    color: #909399;
    font-size: 12px;
  }

  .file-list {
    list-style: none;
    margin: 0;
    padding: 0;
    border: 1px solid #e4e7ed;
    border-radius: 6px;
    max-height: 220px;
    overflow: auto;

    li {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 8px 12px;
      border-bottom: 1px solid #f0f2f5;
      &:last-child { border-bottom: none; }
    }

    .file-name { flex: 1; }
    .file-size { color: #909399; font-size: 12px; width: 80px; }
    .empty { color: #909399; justify-content: center; }
  }
}
</style>
