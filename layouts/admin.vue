<template>
  <el-container class="h-screen">
    <!-- 侧边栏 -->
    <el-aside width="240px" class="bg-white border-r border-gray-200">
      <div class="p-6 border-b border-gray-200">
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
            <span class="text-white font-bold">电</span>
          </div>
          <span class="text-xl font-bold text-gray-800">后台管理</span>
        </div>
      </div>
      
      <el-menu
        :default-active="activeMenu"
        class="el-menu-vertical border-none"
        :ellipsis="false"
        router
      >
        <template v-for="group in menuGroups" :key="group.title">
          <el-sub-menu :index="group.title">
            <template #title>
              <el-icon><component :is="group.icon" /></el-icon>
              <span>{{ group.title }}</span>
            </template>
            <el-menu-item 
              v-for="item in group.items" 
              :key="item.path"
              :index="item.path"
            >
              <el-icon><component :is="item.icon" /></el-icon>
              <span>{{ item.title }}</span>
            </el-menu-item>
          </el-sub-menu>
        </template>
      </el-menu>
      
      <div class="absolute bottom-0 w-60 p-6 border-t border-gray-200">
        <el-button type="text" class="text-gray-600 hover:text-blue-600">
          <el-icon class="mr-2"><Lock /></el-icon>
          退出登录
        </el-button>
      </div>
    </el-aside>

    <!-- 主内容区 -->
    <el-container>
      <!-- 顶部导航 -->
      <el-header class="bg-white shadow-sm flex items-center justify-between px-6 border-b border-gray-200">
        <h1 class="text-lg font-semibold text-gray-800">{{ pageTitle }}</h1>
        <div class="flex items-center space-x-4">
          <span class="text-gray-600">管理员</span>
          <el-avatar :size="40" class="bg-blue-100 text-blue-600">管</el-avatar>
        </div>
      </el-header>

      <!-- 内容区 -->
      <el-main class="bg-gray-50 overflow-auto">
        <slot />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { House, Document, Suitcase, Reading, ChatDotRound, Monitor, Trophy, Star, Message, Lock, Setting } from '@element-plus/icons-vue'

const route = useRoute()

const menuGroups = [
  {
    title: '首页管理',
    icon: House,
    items: [
      { path: '/admin', title: '仪表盘', icon: Monitor }
    ]
  },
  {
    title: '关于我们',
    icon: Document,
    items: [
      { path: '/admin/about', title: '公司介绍', icon: Document }
    ]
  },
  {
    title: '服务项目',
    icon: Suitcase,
    items: [
      { path: '/admin/services', title: '服务管理', icon: Star }
    ]
  },
  {
    title: '工程案例',
    icon: Trophy,
    items: [
      { path: '/admin/cases', title: '案例管理', icon: Trophy }
    ]
  },
  {
    title: '新闻资讯',
    icon: Reading,
    items: [
      { path: '/admin/articles', title: '文章管理', icon: Document }
    ]
  },
  {
    title: '联系我们',
    icon: ChatDotRound,
    items: [
      { path: '/admin/messages', title: '留言管理', icon: Message }
    ]
  },
  {
    title: '系统设置',
    icon: Setting,
    items: [
      { path: '/admin/settings', title: '网站设置', icon: Setting }
    ]
  }
]

const activeMenu = computed(() => route.path)

const pageTitle = computed(() => {
  let title = '后台管理'
  menuGroups.forEach(group => {
    group.items.forEach(item => {
      if (item.path === route.path) {
        title = item.title
      }
    })
  })
  return title
})
</script>

<style scoped>
.el-menu {
  border-right: none;
}
.el-menu-vertical:not(.el-menu--collapse) {
  width: 240px;
}
</style>
