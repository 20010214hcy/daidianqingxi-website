<template>
  <div>
    <!-- Page Header -->
    <section class="bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900 text-white py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl md:text-5xl font-bold mb-4">工程案例</h1>
        <p class="text-xl text-slate-300">查看我们成功完成的清洗项目</p>
      </div>
    </section>

    <!-- Cases List -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="caseItem in cases" :key="caseItem.id" class="card overflow-hidden group">
            <div class="h-56 relative overflow-hidden">
              <img v-if="caseItem.coverImage" 
                :src="caseItem.coverImage" 
                :alt="caseItem.title"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div v-else class="h-full bg-gradient-to-br from-primary-200 to-primary-400 flex items-center justify-center">
                <span class="text-7xl text-primary-700">🏭</span>
              </div>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold text-slate-800 mb-2 group-hover:text-primary-600 transition-colors">
                {{ caseItem.title }}
              </h3>
              <p class="text-slate-600 mb-4 line-clamp-2">{{ caseItem.description }}</p>
              <div class="flex items-center justify-between text-sm">
                <div class="flex items-center text-slate-500">
                  <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  </svg>
                  {{ caseItem.location }}
                </div>
                <div class="text-slate-500">
                  {{ formatDate(caseItem.endDate || caseItem.createdAt) }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default'
})

const cases = ref<any[]>([])

// 格式化日期
const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit' })
}

// 从 API 获取案例列表
const fetchCases = async () => {
  try {
    const response = await $fetch('/api/cases')
    if (response.success) {
      cases.value = response.data.list || response.data || []
    }
  } catch (error) {
    console.error('获取案例列表失败:', error)
  }
}

// 页面加载时获取数据
onMounted(() => {
  fetchCases()
})
</script>
