<template>
  <div>
    <!-- Page Header -->
    <section class="bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900 text-white py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl md:text-5xl font-bold mb-4">联系我们</h1>
        <p class="text-xl text-slate-300">我们期待与您合作</p>
      </div>
    </section>

    <!-- Contact Content -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <!-- Contact Info -->
          <div>
            <h2 class="text-2xl font-bold text-slate-800 mb-8">联系方式</h2>
            
            <div class="space-y-6">
              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="text-lg font-semibold text-slate-800 mb-1">公司地址</h3>
                  <p class="text-slate-600">北京市朝阳区工业大道123号科技大厦A座18层</p>
                </div>
              </div>

              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="text-lg font-semibold text-slate-800 mb-1">联系电话</h3>
                  <p class="text-slate-600">客服热线：400-888-8888</p>
                  <p class="text-slate-600">业务咨询：010-12345678</p>
                </div>
              </div>

              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="text-lg font-semibold text-slate-800 mb-1">电子邮箱</h3>
                  <p class="text-slate-600">业务咨询：contact@daidianqingxi.com</p>
                  <p class="text-slate-600">售后服务：service@daidianqingxi.com</p>
                </div>
              </div>

              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="text-lg font-semibold text-slate-800 mb-1">工作时间</h3>
                  <p class="text-slate-600">周一至周五：9:00 - 18:00</p>
                  <p class="text-slate-600">周六：9:00 - 12:00</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Contact Form -->
          <div>
            <h2 class="text-2xl font-bold text-slate-800 mb-8">在线留言</h2>
            
            <form @submit.prevent="submitForm" class="space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium text-slate-700 mb-2">姓名 *</label>
                  <input 
                    v-model="formData.name"
                    type="text" 
                    required
                    class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                    placeholder="请输入您的姓名"
                  >
                </div>
                <div>
                  <label class="block text-sm font-medium text-slate-700 mb-2">电话 *</label>
                  <input 
                    v-model="formData.phone"
                    type="tel" 
                    required
                    class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                    placeholder="请输入您的电话"
                  >
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium text-slate-700 mb-2">邮箱</label>
                  <input 
                    v-model="formData.email"
                    type="email" 
                    class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                    placeholder="请输入您的邮箱"
                  >
                </div>
                <div>
                  <label class="block text-sm font-medium text-slate-700 mb-2">公司名称</label>
                  <input 
                    v-model="formData.company"
                    type="text" 
                    class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                    placeholder="请输入公司名称"
                  >
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-slate-700 mb-2">咨询主题</label>
                <input 
                  v-model="formData.subject"
                  type="text" 
                  class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                  placeholder="请输入咨询主题"
                >
              </div>

              <div>
                <label class="block text-sm font-medium text-slate-700 mb-2">留言内容 *</label>
                <textarea 
                  v-model="formData.content"
                  required
                  rows="5"
                  class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors resize-none"
                  placeholder="请详细描述您的需求..."
                ></textarea>
              </div>

              <button 
                type="submit"
                :disabled="isSubmitting"
                class="btn-primary w-full py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {{ isSubmitting ? '提交中...' : '提交留言' }}
              </button>

              <p v-if="submitMessage" :class="submitMessage.includes('成功') ? 'text-green-600' : 'text-red-600'" class="text-center">
                {{ submitMessage }}
              </p>
            </form>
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

const formData = ref({
  name: '',
  phone: '',
  email: '',
  company: '',
  subject: '',
  content: ''
})

const isSubmitting = ref(false)
const submitMessage = ref('')

const submitForm = async () => {
  isSubmitting.value = true
  submitMessage.value = ''

  try {
    const response = await $fetch('/api/messages', {
      method: 'POST',
      body: formData.value
    })

    if (response.success) {
      submitMessage.value = '留言提交成功！我们会尽快与您联系。'
      formData.value = {
        name: '',
        phone: '',
        email: '',
        company: '',
        subject: '',
        content: ''
      }
    } else {
      submitMessage.value = response.message || '提交失败，请稍后重试。'
    }
  } catch (error) {
    submitMessage.value = '提交失败，请稍后重试。'
    console.error('Submit error:', error)
  } finally {
    isSubmitting.value = false
  }
}
</script>
