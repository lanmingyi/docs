# Upload 上传

Upload 系列组件，包含三个导出，都基于 element-plus 的 `el-upload`：

| 组件 | 文件 | 定位 |
|------|------|------|
| `CUploadAttachment` | `src/UploadAttachment.vue` | 通用上传，`action` 可配置（默认 `/api/oss/file/uploadFile`），支持格式/大小校验、超限提示、`list-type`、图片预览 |
| `CUpload` | `src/Upload.vue` | 受控文件列表上传，`v-model:file-list` 绑定文件 id 数组，默认 `picture-card` 图片墙 |
| `CUploadFile` | `src/upload-file.vue` | 已上传文件列表展示与删除，内部复用 `CUploadAttachment` 触发上传 |

## Basic Usage

::: preview
demo-preview=./upload.vue
:::

## CUploadAttachment Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| action | 上传地址 | `string` | `/api/oss/file/uploadFile` |
| name | 上传文件字段名 | `string` | `file` |
| data | 上传附加参数 | `object` | `{ bussType: 'sce', systemId: '0' }` |
| fileList | 已上传文件列表 | `array` | `[]` |
| multiple | 是否支持多选 | `boolean` | `true` |
| limit | 允许上传文件最大数量 | `number` | - |
| listType | 文件列表类型 | `string` | `text` |
| drag | 是否支持拖拽上传 | `boolean` | `false` |
| accept | 接受的文件类型 | `string` | - |
| acceptType | 内置类型（file/image/json/zip/none） | `string` | `image` |
| customAccept | 自定义校验类型 | `string` | - |
| fileMaxSize | 单个文件最大尺寸（MB） | `number` | - |
| showFileList | 是否显示文件列表 | `boolean` | `true` |
| width | picture-card 宽 | `string` | `100%` |
| height | picture-card 高 | `string` | `120px` |

## CUploadAttachment Events

| 事件 | 说明 | 参数 |
|------|------|------|
| success | 上传成功/移除文件后 | `(fileIds: string[], files)` |
| handlePreview | 非 picture-card 模式点击文件 | `(uploadFile)` |
| beforeUpload | 上传前 | `(rawFile, setSize)` |

## CUpload Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| fileList | 文件 id 数组或单个 id（受控） | `array / string` | `[]` |
| fileMaxSize | 单个文件最大尺寸（MB） | `number` | `200` |
| width | picture-card 宽 | `string` | `120px` |
| height | picture-card 高 | `string` | `120px` |

## CUpload Events

| 事件 | 说明 | 参数 |
|------|------|------|
| update:fileList | 文件列表变化（返回 fileId 数组） | `(fileIds: string[])` |

## CUploadFile Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| modelValue | 已上传文件列表（v-model） | `{ fileName: string; fileId: string }[]` | `[]` |
| allowUpload | 是否允许上传 | `boolean` | `true` |
| allowDownload | 是否允许下载 | `boolean` | `true` |
| closable | 文件标签是否可关闭 | `boolean` | `true` |

## CUploadFile Events

| 事件 | 说明 | 参数 |
|------|------|------|
| update:modelValue | 文件列表更新 | `(files: FileType[])` |
| success | 上传成功 | `(val: string[], file: FileType[])` |
| click | 点击文件标签 | `(fileId: string)` |
