<template>
  <div class="demo">
    <div class="toolbar">
      <el-select v-model="language" style="width: 160px">
        <el-option label="JSON" value="json" />
        <el-option label="JavaScript" value="javascript" />
        <el-option label="TypeScript" value="typescript" />
        <el-option label="HTML" value="html" />
      </el-select>
      <el-switch v-model="readonly" active-text="只读" />
      <el-button size="small" @click="formatJson">格式化 JSON</el-button>
      <el-button size="small" type="primary" @click="loadSample">载入示例</el-button>
    </div>

    <div class="editor-box">
      <ClientOnly>
        <CMonaco
          v-model="code"
          :language="language"
          :readonly="readonly"
          height="260px"
        />
      </ClientOnly>
    </div>

    <div class="output">
      <div class="output-title">v-model 实时值（双向绑定）：</div>
      <pre class="output-code">{{ code }}</pre>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { CMonaco } from '@simple/ui/optional/monaco'

const language = ref<'json' | 'javascript' | 'typescript' | 'html'>('json')
const readonly = ref(false)

const samples = {
  json: '{ "name": "simple-ui", "version": "1.0.0", "deps": ["vue", "element-plus", "monaco-editor"], "engines": { "node": ">=18" } }',
  javascript: 'function greet(name) {\n  const msg = `Hello, ${name}!`\n  console.log(msg)\n  return msg\n}\n\ngreet("world")',
  typescript: 'interface User {\n  id: number\n  name: string\n  role: "admin" | "member"\n}\n\nconst user: User = {\n  id: 1,\n  name: "张三",\n  role: "admin"\n}\n\nfunction describe(u: User): string {\n  return `${u.name} (${u.role})`\n}',
  html: '<!DOCTYPE html>\n<html lang="zh-CN">\n<head>\n  <meta charset="UTF-8">\n  <title>示例</title>\n</head>\n<body>\n  <h1>Hello simple-ui</h1>\n</body>\n</html>'
}

const code = ref(samples.json)

const loadSample = () => {
  code.value = samples[language.value]
}

const formatJson = () => {
  if (language.value !== 'json') return
  try {
    code.value = JSON.stringify(JSON.parse(code.value), null, 2)
  } catch {
    /* 非合法 JSON 忽略 */
  }
}
</script>

<style scoped lang="less">
.demo {
  font-size: 13px;

  .toolbar {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 12px;
  }

  .editor-box {
    border: 1px solid #e4e7ed;
    border-radius: 6px;
    overflow: hidden;
  }

  .output {
    margin-top: 12px;

    &-title {
      color: #909399;
      margin-bottom: 6px;
    }

    &-code {
      margin: 0;
      padding: 10px 12px;
      background: #f5f7fa;
      border-radius: 6px;
      max-height: 140px;
      overflow: auto;
      font-size: 12px;
      line-height: 1.6;
      white-space: pre-wrap;
      word-break: break-all;
    }
  }
}
</style>
