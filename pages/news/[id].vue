<template>
  <div>
    <!-- Page Header -->
    <section class="bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900 text-white pt-10 pb-4">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-4">
        <div class="flex items-center space-x-2 text-slate-300 mb-8">
          <NuxtLink to="/news" class="hover:text-white transition-colors flex items-center">
            <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
            </svg>
            返回新闻列表
          </NuxtLink>
        </div>
        <div v-if="article.id" class="flex items-center space-x-4 mb-6">
          <span class="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">
            {{ getCategoryLabel(article.category) }}
          </span>
          <span class="text-slate-300 text-sm">{{ formatDate(article.publishedAt || article.createdAt) }}</span>
          <span class="text-slate-300 text-sm flex items-center">
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
            </svg>
            {{ article.viewCount || 0 }} 次浏览
          </span>
        </div>
        <h1 v-if="article.id" class="text-3xl md:text-4xl font-bold mb-4">{{ article.title }}</h1>
        <div v-else class="text-center">
          <div class="animate-pulse">加载中...</div>
        </div>
      </div>
    </section>

    <!-- Article Content -->
    <section v-if="article.id" class="py-16 bg-white">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- 封面图 -->
        <div v-if="article.coverImage" class="mb-12">
          <img 
            :src="article.coverImage" 
            :alt="article.title"
            class="w-full rounded-lg shadow-lg"
          />
        </div>

        <!-- 文章内容 -->
        <div 
          class="w-e-text-container"
          v-html="article.content"
        ></div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import "@wangeditor/editor/dist/css/style.css";

definePageMeta({
  layout: 'default'
})

const route = useRoute()
const articleId = Number(route.params.id)

const article = ref<any>({})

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

const fetchArticle = async () => {
  try {
    const response = await $fetch(`/api/articles/${articleId}`)
    if (response.success) {
      article.value = response.data
    }
  } catch (error) {
    console.error('获取文章详情失败:', error)
  }
}

onMounted(() => {
  fetchArticle()
})
</script>

<style>
/* 富文本渲染样式 - 完全还原编辑器效果 */
.w-e-text-container {
  font-size: 16px;
  line-height: 1.8;
  color: #333;
  word-wrap: break-word;
}

.w-e-text-container p {
  margin: 1em 0;
  line-height: 1.8;
}

.w-e-text-container h1 {
  font-size: 2em;
  font-weight: bold;
  margin: 0.67em 0;
  line-height: 1.5;
}

.w-e-text-container h2 {
  font-size: 1.5em;
  font-weight: bold;
  margin: 0.83em 0;
  line-height: 1.5;
}

.w-e-text-container h3 {
  font-size: 1.17em;
  font-weight: bold;
  margin: 1em 0;
  line-height: 1.5;
}

.w-e-text-container h4 {
  font-size: 1em;
  font-weight: bold;
  margin: 1.33em 0;
  line-height: 1.5;
}

.w-e-text-container ul,
.w-e-text-container ol {
  padding-left: 2em;
  margin: 1em 0;
}

.w-e-text-container li {
  margin: 0.5em 0;
  line-height: 1.8;
}

.w-e-text-container blockquote {
  border-left: 4px solid #dfe2e5;
  padding: 0 1em;
  color: #6a737d;
  margin: 1em 0;
}

.w-e-text-container a {
  color: #0366d6;
  text-decoration: none;
}

.w-e-text-container a:hover {
  text-decoration: underline;
}

/* 图片样式 - 不强制对齐，完全保留编辑器原始 style */
.w-e-text-container img {
  max-width: 100% !important;
  height: auto !important;
  border-radius: 0.5rem;
}

.w-e-text-container hr {
  border: none;
  border-top: 1px solid #dfe2e5;
  margin: 2em 0;
}

.w-e-text-container code {
  background-color: rgba(27, 31, 35, 0.05);
  padding: 0.2em 0.4em;
  border-radius: 3px;
  font-size: 85%;
  margin: 0;
}

.w-e-text-container pre {
  background-color: #f6f8fa;
  padding: 16px;
  overflow: auto;
  font-size: 85%;
  line-height: 1.45;
  border-radius: 6px;
  margin: 1em 0;
}

.w-e-text-container pre code {
  background-color: transparent;
  padding: 0;
}

.w-e-text-container table {
  border-spacing: 0;
  border-collapse: collapse;
  width: 100%;
  margin: 1em 0;
}

.w-e-text-container th,
.w-e-text-container td {
  border: 1px solid #dfe2e5;
  padding: 6px 13px;
}

.w-e-text-container th {
  font-weight: bold;
  background-color: #f6f8fa;
}

.w-e-text-container::after {
  content: "";
  display: table;
  clear: both;
}
</style>
