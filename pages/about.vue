<template>
  <div>
    <!-- Page Header -->
    <section class="bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900 text-white py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl md:text-5xl font-bold mb-4">关于我们</h1>
        <p class="text-xl text-slate-300">了解我们的企业历程和专业实力</p>
      </div>
    </section>

    <!-- Company Overview -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="section-title">{{ aboutContent.overviewTitle || '企业简介' }}</h2>
            <div class="text-slate-600 text-lg mb-6 w-e-text-container" v-html="aboutContent.overviewContent"></div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl p-8 text-center">
              <div class="text-4xl font-bold text-primary-700 mb-2">10+</div>
              <div class="text-slate-700">年行业经验</div>
            </div>
            <div class="bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl p-8 text-center">
              <div class="text-4xl font-bold text-primary-700 mb-2">500+</div>
              <div class="text-slate-700">成功案例</div>
            </div>
            <div class="bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl p-8 text-center">
              <div class="text-4xl font-bold text-primary-700 mb-2">50+</div>
              <div class="text-slate-700">专业团队</div>
            </div>
            <div class="bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl p-8 text-center">
              <div class="text-4xl font-bold text-primary-700 mb-2">99%</div>
              <div class="text-slate-700">客户满意度</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Culture -->
    <section v-if="cultureItems.length > 0" class="py-20 bg-slate-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="section-title">{{ aboutContent.cultureTitle || '企业文化' }}</h2>
          <p class="text-slate-600 text-lg max-w-2xl mx-auto">
            我们的核心价值观和企业精神
          </p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div v-for="(item, index) in cultureItems" :key="index" class="card p-8 text-center">
            <div class="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span class="text-4xl">{{ item.icon || '💡' }}</span>
            </div>
            <h3 class="text-xl font-bold text-slate-800 mb-3">{{ item.title || '文化标题' }}</h3>
            <p class="text-slate-600">{{ item.description || '文化描述' }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Team -->
    <section v-if="teamMembers.length > 0" class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="section-title">{{ aboutContent.teamTitle || '专业团队' }}</h2>
          <p class="text-slate-600 text-lg max-w-2xl mx-auto">
            经验丰富的技术团队，为您提供专业服务
          </p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="(member, index) in teamMembers" :key="index" class="card text-center p-6">
            <div class="w-24 h-24 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden">
              <img v-if="member.avatar" :src="member.avatar" class="w-full h-full object-cover" />
              <span v-else class="text-4xl text-white">👤</span>
            </div>
            <h3 class="text-lg font-bold text-slate-800 mb-1">{{ member.name || '姓名' }}</h3>
            <p class="text-primary-600 mb-3">{{ member.position || '职位' }}</p>
            <p class="text-slate-600 text-sm">{{ member.description || '描述' }}</p>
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

const aboutContent = ref({
  overviewTitle: '',
  overviewContent: '',
  cultureTitle: '',
  cultureItems: '[]',
  teamTitle: '',
  teamMembers: '[]'
})

const cultureItems = ref<any[]>([])
const teamMembers = ref<any[]>([])

const loadAboutContent = async () => {
  try {
    if (typeof window !== 'undefined') {
      const savedData = localStorage.getItem('aboutContent')
      if (savedData) {
        const data = JSON.parse(savedData)
        aboutContent.value.overviewTitle = data.overviewTitle || ''
        aboutContent.value.overviewContent = data.overviewContent || ''
        aboutContent.value.cultureTitle = data.cultureTitle || ''
        aboutContent.value.teamTitle = data.teamTitle || ''
        cultureItems.value = data.cultureItems || []
        teamMembers.value = data.teamMembers || []
        return
      }
    }
    
    const response = await $fetch('/api/about')
    if (response.success && response.data) {
      aboutContent.value = response.data
      
      try {
        cultureItems.value = JSON.parse(response.data.cultureItems || '[]')
      } catch {
        cultureItems.value = []
      }
      
      try {
        teamMembers.value = JSON.parse(response.data.teamMembers || '[]')
      } catch {
        teamMembers.value = []
      }
    }
  } catch (error) {
    console.error('加载关于我们内容失败', error)
  }
}

onMounted(() => {
  loadAboutContent()
})
</script>

<style>
.w-e-text-container {
  font-size: 16px;
  line-height: 1.8;
  color: #334155;
}
.w-e-text-container img {
  max-width: 100% !important;
  height: auto !important;
  border-radius: 0.5rem;
}
</style>