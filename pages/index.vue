<template>
  <div>
    <!-- Hero Section -->
    <section class="relative text-white py-24 bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <div class="flex items-center justify-center mb-6">
            <div class="w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-700 rounded-xl flex items-center justify-center mr-4">
              <span class="text-white font-bold text-2xl">电</span>
            </div>
            <div>
              <h1 class="text-4xl md:text-5xl font-bold">
                专业<span class="text-primary-400">带电清洗</span>服务
              </h1>
              <p class="text-slate-300 mt-2">专业工业清洗服务商</p>
            </div>
          </div>
          <p class="text-lg md:text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
            我们专注于电力设备带电清洗、工业设备维护，为您提供安全、高效、专业的清洗解决方案
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <NuxtLink to="/contact" class="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-lg font-medium text-lg transition-colors">
              立即咨询
            </NuxtLink>
            <NuxtLink to="/services" class="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-lg font-medium text-lg transition-colors">
              了解更多
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Quick Stats -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div class="text-center p-6">
            <div class="text-4xl font-bold text-primary-600">10+</div>
            <div class="text-slate-600 mt-2">年行业经验</div>
          </div>
          <div class="text-center p-6">
            <div class="text-4xl font-bold text-primary-600">500+</div>
            <div class="text-slate-600 mt-2">成功案例</div>
          </div>
          <div class="text-center p-6">
            <div class="text-4xl font-bold text-primary-600">50+</div>
            <div class="text-slate-600 mt-2">专业团队</div>
          </div>
          <div class="text-center p-6">
            <div class="text-4xl font-bold text-primary-600">99%</div>
            <div class="text-slate-600 mt-2">客户满意度</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Overview -->
    <section class="py-16 bg-slate-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-slate-800 mb-4">我们的服务</h2>
          <p class="text-slate-600 text-lg max-w-2xl mx-auto">
            提供全方位的工业清洗解决方案
          </p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div v-for="service in services" :key="service.id" class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group">
            <div class="h-48 overflow-hidden">
              <img 
                v-if="service.coverImage"
                :src="service.coverImage" 
                :alt="service.title"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div v-else class="w-full h-full bg-gradient-to-br from-primary-100 to-primary-300 flex items-center justify-center">
                <span class="text-6xl">⚡</span>
              </div>
            </div>
            <div class="p-8">
              <h3 class="text-xl font-bold text-slate-800 mb-3">{{ service.title }}</h3>
              <p class="text-slate-600">{{ service.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: '首页 - 带电清洗'
})

definePageMeta({
  layout: 'default'
})

const services = ref<any[]>([])

// 从 API 获取服务列表
const fetchServices = async () => {
  try {
    const response = await $fetch('/api/services')
    if (response.success) {
      services.value = response.data || []
    }
  } catch (error) {
    console.error('获取服务列表失败:', error)
  }
}

// 页面加载时获取数据
onMounted(() => {
  fetchServices()
})
</script>
