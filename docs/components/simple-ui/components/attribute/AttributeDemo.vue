<template>
  <div class="demo">
    <h3>基本使用</h3>
    <CAttribute>
      <CAttributeItem label="姓名" value="张三" />
      <CAttributeItem label="年龄" value="28" />
      <CAttributeItem label="邮箱" value="zhangsan@example.com" />
    </CAttribute>

    <h3>可编辑模式</h3>
    <CAttribute allow-edit v-model:data="form">
      <CAttributeItem label="姓名" prop="name" />
      <CAttributeItem label="年龄" prop="age" />
      <CAttributeItem label="邮箱" prop="email" />
    </CAttribute>

    <h3>自定义标签宽度</h3>
    <CAttribute label-width="200px">
      <CAttributeItem label="姓名" value="张三" />
      <CAttributeItem label="年龄" value="28" />
      <CAttributeItem label="邮箱" value="zhangsan@example.com" />
    </CAttribute>

    <h3>自定义内容</h3>
    <CAttribute>
      <CAttributeItem label="姓名">
        <template #label>
          <span class="required-label">*姓名</span>
        </template>
        <input v-model="name" placeholder="请输入姓名" />
      </CAttributeItem>
      <CAttributeItem label="年龄">
        <input v-model="age" placeholder="请输入年龄" type="number" />
      </CAttributeItem>
      <CAttributeItem label="操作">
        <button @click="handleSubmit" class="submit-btn">提交</button>
      </CAttributeItem>
    </CAttribute>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { CAttribute, CAttributeItem } from '@simple/ui'

const form = ref({
  name: '张三',
  age: '28',
  email: 'zhangsan@example.com'
})
const name = ref('张三')
const age = ref(25)

const handleSubmit = () => {
  alert(`姓名: ${name.value}, 年龄: ${age.value}`)
}
</script>

<style>
.required-label {
  color: #f56c6c;
  font-weight: bold;
}
.submit-btn {
  padding: 4px 16px;
  background: #409eff;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.submit-btn:hover {
  background: #66b1ff;
}
</style>
