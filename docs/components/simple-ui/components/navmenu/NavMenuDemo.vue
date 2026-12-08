<template>
  <div class="demo">
    <h3>基础用法（折叠侧边菜单）</h3>
    <div class="nav-demo">
      <CNavMenu :menu-list="menuList" style="width: 272px" @change="handleChange" />
    </div>
    <p class="tip">折叠状态：<b>{{ collapsed ? '已折叠' : '展开' }}</b>（点击左上角图标切换）</p>  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { CNavMenu } from '@simple/ui'
import type { MenuTableList } from '@simple/ui'

const collapsed = ref(false)
const handleChange = (val: boolean) => {
  collapsed.value = val
}

const menuList: MenuTableList[] = [
  {
    id: '1',
    pid: '0',
    name: '首页',
    routePath: '/home',
    component: 'Home',
    meta: { title: '首页', icon: 'c-icon-shouye' },
    redirect: '/home',
    type: '1',
    systemType: '1'
  },
  {
    id: '2',
    pid: '0',
    name: '系统管理',
    routePath: '/system',
    component: '',
    meta: { title: '系统管理', icon: 'c-icon-xitong' },
    redirect: '/system',
    type: '1',
    systemType: '1',
    children: [
      { id: '2-1', pid: '2', name: '用户管理', routePath: '/system/user', component: 'User', meta: { title: '用户管理', icon: '' }, redirect: '', type: '1', systemType: '1' },
      { id: '2-2', pid: '2', name: '角色管理', routePath: '/system/role', component: 'Role', meta: { title: '角色管理', icon: '' }, redirect: '', type: '1', systemType: '1' }
    ]
  },
  {
    id: '3',
    pid: '0',
    name: '数据看板',
    routePath: '/dashboard',
    component: 'Dashboard',
    meta: { title: '数据看板', icon: 'c-icon-tubiao' },
    redirect: '/dashboard',
    type: '1',
    systemType: '1'
  }
]

const handleSelect = (key: string) => {
  console.log('选中菜单:', key)
}
</script>
<style scoped lang="less">
.demo {
  h3 { margin: 16px 0 8px; font-size: 14px; color: #666; }
  .nav-demo {
    height: 420px;
    border: 1px solid #e4e7ed;
    border-radius: 6px;
    overflow: hidden;
  }
  .tip { color: #909399; font-size: 13px; margin-top: 12px; }
}
</style>