<template>
  <div class="demo">
    <h3>常用按钮</h3>
    <CButton type="default">默认</CButton>
    <CButton type="primary">主要</CButton>
    <CButton type="success">成功</CButton>
    <CButton type="danger">危险</CButton>

    <h3>按钮尺寸</h3>
    <CButton size="mini">迷你</CButton>
    <CButton size="small">小</CButton>
    <CButton size="medium">中</CButton>

    <h3>禁用状态</h3>
    <CButton disabled>禁用按钮</CButton>
  </div>
</template>

<script setup lang="ts">
import { CButton } from '@simple/ui'
</script>
