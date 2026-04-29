<template>
  <div>
    <!-- Page Header -->
    <section class="bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900 text-white py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl md:text-5xl font-bold mb-4">服务项目</h1>
        <p class="text-xl text-slate-300">专业的工业清洗解决方案</p>
      </div>
    </section>

    <!-- Services Grid -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div 
            v-for="service in services" 
            :key="service.id"
            class="service-card group border border-slate-200 rounded-2xl overflow-hidden"
          >
            <!-- Card Image -->
            <div class="service-image-wrapper overflow-hidden">
              <img 
                v-if="service.coverImage"
                :src="service.coverImage" 
                :alt="service.title"
                class="service-image"
              />
              <div v-else class="service-image bg-gradient-to-br from-primary-100 to-primary-300 flex items-center justify-center">
                <span class="text-6xl">⚡</span>
              </div>
              <div class="service-overlay"></div>
            </div>
            
            <!-- Card Content -->
            <div class="service-content p-6 bg-white">
              <h3 class="text-xl font-bold text-slate-800 mb-3 line-clamp-2">{{ service.title }}</h3>
              <p class="text-slate-600 mb-4 line-clamp-3">{{ service.description }}</p>
              <NuxtLink to="/contact" class="text-primary-600 font-medium hover:text-primary-700 transition-colors inline-flex items-center">
                了解详情
                <svg class="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-slate-50">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl font-bold text-slate-800 mb-4">需要定制化服务？</h2>
        <p class="text-lg text-slate-600 mb-8">
          我们可以根据您的具体需求，提供量身定制的清洗解决方案
        </p>
        <NuxtLink to="/contact" class="btn-primary">
          联系我们
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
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

<style scoped>
.service-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}

.service-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  border-color: #c7d2fe;
}

.service-image-wrapper {
  position: relative;
  aspect-ratio: 16/9;
  overflow: hidden;
}

.service-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.service-card:hover .service-image {
  transform: scale(1.1);
}

.service-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 60%);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.service-card:hover .service-overlay {
  opacity: 1;
}

.service-content {
  transition: all 0.3s ease;
}

.service-card:hover .service-content {
  background-color: #fafbff;
}
</style>
