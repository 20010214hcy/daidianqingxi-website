export default defineNuxtConfig({
  devtools: { enabled: true },
  
  modules: ['@nuxtjs/tailwindcss', '@element-plus/nuxt'],
  
  css: ['~/assets/css/main.css'],
  
  app: {
    head: {
      title: '带电清洗 - 专业工业清洗服务',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: '专业带电清洗服务，电力设备清洗，工业清洗工程' }
      ],
    }
  },
  
  devServer: {
    port: 3000,
    host: 'localhost'
  },
  
  typescript: {
    strict: true,
    typeCheck: false,
  }
})
