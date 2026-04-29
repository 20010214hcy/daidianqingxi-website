<template>
  <div>
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold text-slate-800">留言管理</h2>
    </div>

    <div class="bg-white rounded-xl shadow-sm overflow-hidden">
      <table class="w-full">
        <thead class="bg-slate-50">
          <tr>
            <th class="px-6 py-4 text-left text-sm font-semibold text-slate-700">姓名</th>
            <th class="px-6 py-4 text-left text-sm font-semibold text-slate-700">电话</th>
            <th class="px-6 py-4 text-left text-sm font-semibold text-slate-700">主题</th>
            <th class="px-6 py-4 text-left text-sm font-semibold text-slate-700">状态</th>
            <th class="px-6 py-4 text-left text-sm font-semibold text-slate-700">提交时间</th>
            <th class="px-6 py-4 text-left text-sm font-semibold text-slate-700">操作</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200">
          <tr v-for="message in messages" :key="message.id" class="hover:bg-slate-50">
            <td class="px-6 py-4">
              <p class="text-slate-800 font-medium">{{ message.name }}</p>
            </td>
            <td class="px-6 py-4 text-slate-600">{{ message.phone }}</td>
            <td class="px-6 py-4 text-slate-600 truncate max-w-xs">{{ message.subject || '-' }}</td>
            <td class="px-6 py-4">
              <span :class="getStatusClass(message.status)">{{ getStatusLabel(message.status) }}</span>
            </td>
            <td class="px-6 py-4 text-slate-600">{{ formatDate(message.createdAt) }}</td>
            <td class="px-6 py-4">
              <div class="flex space-x-2">
                <button @click="viewMessage(message)" class="text-primary-600 hover:text-primary-700 text-sm font-medium">查看/回复</button>
                <button @click="deleteMessage(message.id)" class="text-red-600 hover:text-red-700 text-sm font-medium">删除</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- View/Reply Modal -->
    <div v-if="showViewModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div class="flex justify-between items-center p-6 border-b">
          <h3 class="text-xl font-bold text-slate-800">查看留言</h3>
          <button @click="showViewModal = false" class="text-slate-500 hover:text-slate-700">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div class="p-6 space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <p class="text-sm text-slate-500">姓名</p>
              <p class="font-medium text-slate-800">{{ currentMessage?.name }}</p>
            </div>
            <div>
              <p class="text-sm text-slate-500">电话</p>
              <p class="font-medium text-slate-800">{{ currentMessage?.phone }}</p>
            </div>
            <div>
              <p class="text-sm text-slate-500">邮箱</p>
              <p class="font-medium text-slate-800">{{ currentMessage?.email || '-' }}</p>
            </div>
            <div>
              <p class="text-sm text-slate-500">公司</p>
              <p class="font-medium text-slate-800">{{ currentMessage?.company || '-' }}</p>
            </div>
          </div>

          <div>
            <p class="text-sm text-slate-500">主题</p>
            <p class="font-medium text-slate-800">{{ currentMessage?.subject || '-' }}</p>
          </div>

          <div>
            <p class="text-sm text-slate-500">留言内容</p>
            <p class="mt-1 text-slate-700 whitespace-pre-wrap">{{ currentMessage?.content }}</p>
          </div>

          <div class="pt-4 border-t">
            <label class="block text-sm font-medium text-slate-700 mb-2">回复内容</label>
            <textarea 
              v-model="replyContent"
              rows="4"
              class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            ></textarea>
          </div>

          <div class="flex justify-end space-x-3 pt-4">
            <button 
              type="button" 
              @click="showViewModal = false"
              class="btn-secondary"
            >
              关闭
            </button>
            <button 
              type="button" 
              @click="handleReply"
              class="btn-primary"
            >
              回复
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

useHead({
  title: '留言管理 - 后台管理'
})

definePageMeta({
  layout: 'admin'
})

const messages = ref<any[]>([])
const showViewModal = ref(false)
const currentMessage = ref<any>(null)
const replyContent = ref('')

// 获取留言列表
const fetchMessages = async () => {
  try {
    const response = await $fetch('/api/messages')
    if (response.success) {
      messages.value = response.data.list || response.data || []
    }
  } catch (error) {
    console.error('获取留言列表失败:', error)
  }
}

// 查看留言
const viewMessage = (message: any) => {
  currentMessage.value = message
  replyContent.value = message.reply || ''
  showViewModal.value = true
}

// 删除留言
const deleteMessage = async (id: number) => {
  if (!confirm('确定要删除这条留言吗？')) return

  try {
    await $fetch(`/api/messages/${id}`, { method: 'DELETE' })
    await fetchMessages()
  } catch (error) {
    console.error('删除留言失败:', error)
  }
}

// 回复留言
const handleReply = async () => {
  if (!currentMessage.value) return

  try {
    await $fetch(`/api/messages/${currentMessage.value.id}`, {
      method: 'PUT',
      body: {
        reply: replyContent.value,
        status: 'replied'
      }
    })

    showViewModal.value = false
    await fetchMessages()
  } catch (error) {
    console.error('回复留言失败:', error)
  }
}

// 工具函数
const getStatusLabel = (status: string) => {
  const labels: Record<string, string> = {
    pending: '待处理',
    replied: '已回复',
    closed: '已关闭'
  }
  return labels[status] || status
}

const getStatusClass = (status: string) => {
  const classes: Record<string, string> = {
    pending: 'px-2 py-1 bg-yellow-100 text-yellow-700 text-sm rounded',
    replied: 'px-2 py-1 bg-green-100 text-green-700 text-sm rounded',
    closed: 'px-2 py-1 bg-slate-100 text-slate-700 text-sm rounded'
  }
  return classes[status] || classes.pending
}

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('zh-CN')
}

// 页面加载时获取数据
onMounted(() => {
  fetchMessages()
})
</script>
