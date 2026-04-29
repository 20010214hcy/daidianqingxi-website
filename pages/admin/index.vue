<template>
  <div class="admin-dashboard">
    <el-row :gutter="20" class="mb-6">
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-slate-500 text-sm">文章总数</p>
              <p class="text-3xl font-bold text-slate-800">{{ stats.articles }}</p>
            </div>
            <div class="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center">
              <el-icon class="text-blue-600" :size="32"><Document /></el-icon>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-slate-500 text-sm">案例总数</p>
              <p class="text-3xl font-bold text-slate-800">{{ stats.cases }}</p>
            </div>
            <div class="w-14 h-14 bg-green-100 rounded-lg flex items-center justify-center">
              <el-icon class="text-green-600" :size="32"><Trophy /></el-icon>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-slate-500 text-sm">服务总数</p>
              <p class="text-3xl font-bold text-slate-800">{{ stats.services }}</p>
            </div>
            <div class="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center">
              <el-icon class="text-purple-600" :size="32"><Suitcase /></el-icon>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-slate-500 text-sm">待回复留言</p>
              <p class="text-3xl font-bold text-slate-800">{{ stats.messages }}</p>
            </div>
            <div class="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center">
              <el-icon class="text-orange-600" :size="32"><ChatDotRound /></el-icon>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20">
      <el-col :span="16">
        <el-card>
          <template #header>
            <div class="card-header">
              <span class="text-lg font-semibold">最近动态</span>
            </div>
          </template>
          <el-timeline>
            <el-timeline-item
              v-for="(item, index) in recentActivities"
              :key="index"
              :timestamp="item.time"
              placement="top"
            >
              {{ item.content }}
            </el-timeline-item>
          </el-timeline>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card>
          <template #header>
            <div class="card-header">
              <span class="text-lg font-semibold">快捷操作</span>
            </div>
          </template>
          <div class="space-y-3">
            <el-button type="primary" class="w-full" @click="navigateTo('/admin/articles')">
              <el-icon class="mr-2"><Document /></el-icon>
              新增文章
            </el-button>
            <el-button type="success" class="w-full" @click="navigateTo('/admin/cases')">
              <el-icon class="mr-2"><Trophy /></el-icon>
              新增案例
            </el-button>
            <el-button type="warning" class="w-full" @click="navigateTo('/admin/services')">
              <el-icon class="mr-2"><Suitcase /></el-icon>
              新增服务
            </el-button>
            <el-button type="info" class="w-full" @click="navigateTo('/admin/messages')">
              <el-icon class="mr-2"><ChatDotRound /></el-icon>
              查看留言
            </el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { Document, Trophy, Suitcase, ChatDotRound } from '@element-plus/icons-vue'

definePageMeta({
  layout: 'admin'
})

useHead({
  title: '仪表盘 - 后台管理'
})

const stats = reactive({
  articles: 0,
  cases: 0,
  services: 0,
  messages: 0
})

const recentActivities = ref([
  { time: '2024-04-22 10:30', content: '系统启动成功' },
  { time: '2024-04-22 09:15', content: '数据库连接正常' }
])

const loadStats = async () => {
  try {
    const [articles, cases, services, allMessages, pendingMessages] = await Promise.all([
      $fetch('/api/articles', { query: { status: 'all', pageSize: 1000 } }),
      $fetch('/api/cases', { query: { status: 'all', pageSize: 1000 } }),
      $fetch('/api/services', { query: { status: 'all' } }),
      $fetch('/api/messages', { query: { pageSize: 1000 } }),
      $fetch('/api/messages', { query: { status: 'pending', pageSize: 1000 } })
    ])
    
    // 文章和案例是分页响应结构
    stats.articles = articles.data?.pagination?.total || 0
    stats.cases = cases.data?.pagination?.total || 0
    // 服务是普通响应结构
    stats.services = services.data?.length || 0
    // 待回复留言使用 status=pending 查询
    stats.messages = pendingMessages.data?.pagination?.total || 0
  } catch (error) {
    console.error('加载统计数据失败', error)
  }
}

const navigateTo = (path: string) => {
  useRouter().push(path)
}

onMounted(() => {
  loadStats()
})
</script>

<style scoped>
.stat-card {
  transition: transform 0.2s;
}
.stat-card:hover {
  transform: translateY(-4px);
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
