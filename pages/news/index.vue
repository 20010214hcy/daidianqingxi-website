<template>
  <div>
    <!-- Page Header -->
    <section class="bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900 text-white py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl md:text-5xl font-bold mb-4">新闻资讯</h1>
        <p class="text-xl text-slate-300">了解行业动态和公司最新消息</p>
      </div>
    </section>

    <!-- News List -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="space-y-8">
          <NuxtLink 
            :to="`/news/${news.id}`"
            v-for="news in newsList" 
            :key="news.id" 
            class="card overflow-hidden hover:shadow-xl transition-shadow flex flex-col md:flex-row block"
          >
            <!-- 封面图片 -->
            <div class="w-full md:w-2/5">
              <div v-if="news.coverImage" class="h-full">
                <img 
                  :src="news.coverImage" 
                  :alt="news.title"
                  class="w-full h-64 md:h-full object-cover"
                />
              </div>
              <div v-else class="h-64 md:h-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                <svg class="w-16 h-16 text-primary-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v6H7V8z"/>
                </svg>
              </div>
            </div>

            <!-- 文章内容 -->
            <div class="p-8 w-full md:w-3/5 flex flex-col justify-center">
              <div class="flex items-center space-x-4 mb-4">
                <span class="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">
                  {{ getCategoryLabel(news.category) }}
                </span>
                <span class="text-slate-500 text-sm">{{ formatDate(news.publishedAt || news.createdAt) }}</span>
              </div>
              <h2 class="text-2xl font-bold text-slate-800 mb-4 hover:text-primary-600 transition-colors">
                {{ news.title }}
              </h2>
              <p class="text-slate-600 mb-6 line-clamp-3">{{ news.summary || (news.content && news.content.length > 100 ? news.content.substring(0, 100) + '...' : '') }}</p>
              <span class="text-primary-600 font-medium inline-flex items-center hover:text-primary-700">
                阅读全文
                <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
              </span>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default'
})

const newsList = ref<any[]>([])

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' })
}

const getCategoryLabel = (category: string) => {
  const labels: Record<string, string> = {
    'news': '行业动态',
    'company': '公司新闻',
    'tech': '技术分享'
  }
  return labels[category] || category
}

const fetchNews = async () => {
  try {
    const response = await $fetch('/api/articles')
    if (response.success && response.data.list) {
      newsList.value = response.data.list || []
    }
  } catch (error) {
    console.error('获取新闻列表失败:', error)
  }
}

onMounted(() => {
  fetchNews()
})
</script>
