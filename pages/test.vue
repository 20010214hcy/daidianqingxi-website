<template>
  <div class="p-8">
    <h1 class="text-3xl font-bold text-blue-600">测试页面</h1>
    <p class="mt-4 text-lg">如果您看到这个页面，说明 Nuxt 项目正常运行！</p>
    <NuxtLink to="/" class="mt-4 inline-block text-primary-600 hover:underline">返回首页</NuxtLink>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: '测试页面'
})
</script>
