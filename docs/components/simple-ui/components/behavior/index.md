# Behavior 行为树编辑器

行为树（Behavior Tree）是一种用于描述游戏 AI 或自动化流程逻辑的树形结构，起源于游戏行业，后被广泛应用于机器人、自动化运维、业务流程编排等场景。
该组件基于 Behavior3 生态构建，是一个**拖拽式行为树可视化编辑器**，包含完整的编辑、管理、导入导出能力。
## 核心概念

行为树由三类元素组成：
| 元素 | 说明 |
|------|------|
| **节点定义（Node）** | 行为节点的"类"定义，描述节点类型、属性、分类。例如一个"打印日志"节点，定义了它属于 Action 类型、有一个 message 属性。|
| **行为树（Tree）** | 一棵由节点实例（Block）通过连线（Connection）组成的树形结构，根节点为 Root。|
| **文件夹（Folder）** | 对节点定义进行分组管理，按 Composite / Decorator / Action / Condition 分类。|

**工作流程**：从左侧面板拖拽节点到画布 → 连线构建逻辑树 → 在右侧面板编辑节点属性 → 导出为 JSON 供运行时使用。
## 基础用法

<!-- ::: preview
demo-preview=./BehaviorDemo.vue
::: -->


## 双向绑定（v-model）
传入 JSON 树结构，编辑器会加载并同步更新：

```vue
<template>
  <CBehavior style="height: 600px" v-model="treeData" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { CBehavior } from '@simple/ui/optional/behavior'

const treeData = ref('')
</script>
```

## 只读模式

使用 `BehaviorRead` 组件以只读方式展示树：
```vue
<template>
  <CBehaviorRead style="height: 400px" v-model="treeData" />
</template>

<script setup lang="ts">
import { CBehaviorRead } from '@simple/ui/optional/behavior'
</script>
```

## 编辑器功能
**画布操作**：左键框选、拖拽移动、右键连接、滚轮缩放、拖拽平移
**节点操作**：从左侧面板拖入新节点、选中后编辑属性、复制/剪切/粘贴
**撤销/重做**：完整的操作历史记录，支持撤销和重做
**自动布局**：一键整理树结构，自动排列节点位置
**导入/导出**：支持导出为 JSON / `.b3` 文件，支持导入已有项目或树
**快捷键**：`Ctrl+Z` 撤销、`Ctrl+A` 全选、`A` 自动布局、`Del` 删除等
## 架构说明

编辑器分为三层：

- **画布层**：基于 CreateJS 引擎，负责节点的渲染、拖拽、连线、选择等交互
- **管理层**：Project 管理项目创建/导入/导出，Tree 管理树结构，Node/Folder 管理节点定义，History 管理撤销重做
- **UI 层**：Vue 3 组件，提供顶部工具栏、左侧节点面板、右侧属性面板、对话框等交互界面
编辑器内部通过事件机制通信，画布上的操作（如选中节点、连线）会触发事件通知到 Vue 组件更新属性面板。
## API

### Behavior Attributes

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value / v-model | `string` | `''` | JSON 序列化的树数据 |
| load-nodes | `() => Promise<any[]>` | — | 异步函数，返回自定义节点/分类定义 |
| left-width | `string` | `'300px'` | 左侧节点面板宽度 |
| right-width | `string` | `'300px'` | 右侧属性面板宽度 |

### Behavior Events

| 事件名 | 载荷 | 说明 |
|--------|------|------|
| add-node | `node: any` | 添加新节点时触发 |
| remove-node | `node: any` | 删除节点时触发 |
| update:modelValue | `value: string` | v-model 更新时触发 |

### BehaviorRead Attributes

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value / v-model | `string` | `null` | JSON 序列化的树数据 |
| load-nodes | `() => Promise<any[]>` | — | 异步函数，返回自定义节点/分类定义 |

### Editor 事件

通过 `inject('editor')` 获取 editor 实例后，可监听以下事件：

`projectcreated`, `projectopened`, `projectimported`, `projectclosed`,
`nodeadded`, `nodechanged`, `noderemoved`, `nodeimported`,
`treeimported`, `treeadded`, `treedeselected`, `treeremoved`, `treeselected`,
`blockadded`, `blockchanged`, `blockremoved`, `blockconnectstart`, `blockconnected`,
`blockselected`, `blockdeselected`,
`connectionremoved`, `connectionadded`,
`folderremoved`, `folderadded`, `folderchanged`
