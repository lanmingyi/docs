<template>
  <div class="demo">
    <h3>基础用法（CUploadAttachment）</h3>
    <p class="tips">通用上传组件，默认展示为 el-button 触发上传，可自定义 action 与校验规则</p>
    <CUploadAttachment
      v-model:file-list="fileList"
      action="/api/oss/file/uploadFile"
      :multiple="true"
      :file-max-size="100"
      :limit="3"
      accept=".doc, .docx, .xlsx, .csv, .ppt, .pptx, .txt, .pdf"
      @success="onAttachmentSuccess"
    >
      <el-button type="primary" size="small">上传附件</el-button>
    </CUploadAttachment>

    <h3>图片卡片模式（CUpload）</h3>
    <p class="tips">受控文件列表，v-model:file-list 绑定文件 id 数组，渲染为图片墙</p>
    <CUpload
      v-model:file-list="imageList"
      :file-max-size="200"
      list-type="picture-card"
      limit="5"
    />

    <h3>文件列表模式（CUploadFile）</h3>
    <p class="tips">已上传文件用 el-tag 展示，支持关闭删除，内部复用 CUploadAttachment 触发上传</p>
    <CUploadFile v-model="uploadedFiles" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { CUploadAttachment, CUpload, CUploadFile } from '@simple/ui';

const fileList = ref<any[]>([]);
const imageList = ref<string[]>([]);
const uploadedFiles = ref<{ fileName: string; fileId: string }[]>([]);

const onAttachmentSuccess = (fileIds: string[], files: any[]) => {
  console.log('uploaded fileIds:', fileIds);
  console.log('uploaded files:', files);
};
</script>

<style scoped lang="less">
.demo {
  h3 { margin: 16px 0 8px; font-size: 14px; color: #666; }
  .tips { margin: 0 0 8px; font-size: 12px; color: #999; }
}
</style>
