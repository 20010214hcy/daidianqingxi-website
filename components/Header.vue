<template>
  <header class="bg-white shadow-md sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-20">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center space-x-2">
          <div v-if="siteSetting.siteLogo" class="h-10  flex items-center justify-center bg-slate-100">
            <img :src="siteSetting.siteLogo" alt="Logo" class="w-full h-full object-contain" />
          </div>
        </NuxtLink>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center space-x-1">
          <NuxtLink 
            to="/" 
            class="nav-link"
            exact-active-class="nav-link-active"
          >
            首页
          </NuxtLink>
          <NuxtLink 
            to="/about" 
            class="nav-link"
            exact-active-class="nav-link-active"
          >
            关于我们
          </NuxtLink>
          <NuxtLink 
            to="/services" 
            class="nav-link"
            exact-active-class="nav-link-active"
          >
            服务项目
          </NuxtLink>
          <NuxtLink 
            to="/cases" 
            class="nav-link"
            exact-active-class="nav-link-active"
          >
            工程案例
          </NuxtLink>
          <NuxtLink 
            to="/news" 
            class="nav-link"
            exact-active-class="nav-link-active"
          >
            新闻资讯
          </NuxtLink>
          <NuxtLink 
            to="/contact" 
            class="nav-link"
            exact-active-class="nav-link-active"
          >
            联系我们
          </NuxtLink>
        </nav>

        <!-- Mobile Menu Button -->
        <button 
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          class="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path 
              stroke-linecap="round" 
              stroke-linejoin="round" 
              stroke-width="2" 
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      <!-- Mobile Navigation -->
      <div 
        v-if="isMobileMenuOpen"
        class="md:hidden pb-4 border-t"
      >
        <nav class="flex flex-col space-y-1 pt-4">
          <NuxtLink 
            to="/" 
            class="nav-link-mobile"
            exact-active-class="nav-link-mobile-active"
            @click="isMobileMenuOpen = false"
          >
            首页
          </NuxtLink>
          <NuxtLink 
            to="/about" 
            class="nav-link-mobile"
            exact-active-class="nav-link-mobile-active"
            @click="isMobileMenuOpen = false"
          >
            关于我们
          </NuxtLink>
          <NuxtLink 
            to="/services" 
            class="nav-link-mobile"
            exact-active-class="nav-link-mobile-active"
            @click="isMobileMenuOpen = false"
          >
            服务项目
          </NuxtLink>
          <NuxtLink 
            to="/cases" 
            class="nav-link-mobile"
            exact-active-class="nav-link-mobile-active"
            @click="isMobileMenuOpen = false"
          >
            工程案例
          </NuxtLink>
          <NuxtLink 
            to="/news" 
            class="nav-link-mobile"
            exact-active-class="nav-link-mobile-active"
            @click="isMobileMenuOpen = false"
          >
            新闻资讯
          </NuxtLink>
          <NuxtLink 
            to="/contact" 
            class="nav-link-mobile"
            exact-active-class="nav-link-mobile-active"
            @click="isMobileMenuOpen = false"
          >
            联系我们
          </NuxtLink>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const isMobileMenuOpen = ref(false)

const siteSetting = ref({
  siteName: '',
  siteSlogan: '',
  siteLogo: '',
  siteIcon: ''
})

const loadSiteSetting = async () => {
  try {
    const response = await $fetch('/api/settings')
    if (response.success && response.data) {
      siteSetting.value = response.data
    }
  } catch (error) {
    console.error('加载网站设置失败', error)
  }
}

onMounted(() => {
  loadSiteSetting()
})
</script>

<style scoped>
.nav-link {
  position: relative;
  padding: 8px 16px;
  color: #64748b;
  font-weight: 500;
  transition: color 0.3s ease;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -16px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 3px;
  background: linear-gradient(90deg, #3b82f6, #2563eb);
  border-radius: 2px;
  transition: width 0.3s ease;
}

.nav-link:hover {
  color: #3b82f6;
}

.nav-link:hover::after {
  width: 40px;
}

.nav-link-active {
  color: #3b82f6 !important;
  font-weight: 600 !important;
}

.nav-link-active::after {
  width: 40px;
}

.nav-link-mobile {
  position: relative;
  display: block;
  padding: 12px 16px;
  color: #64748b;
  font-weight: 500;
  transition: color 0.2s ease;
}

.nav-link-mobile::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 16px;
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, #3b82f6, #2563eb);
  transition: width 0.2s ease;
}

.nav-link-mobile:hover {
  color: #3b82f6;
}

.nav-link-mobile:hover::after {
  width: calc(100% - 32px);
}

.nav-link-mobile-active {
  color: #3b82f6 !important;
  font-weight: 600 !important;
}

.nav-link-mobile-active::after {
  width: calc(100% - 32px);
}
</style>
