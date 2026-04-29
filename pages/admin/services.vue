<template>
  <div>
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold text-slate-800">服务管理</h2>
      <el-button type="primary" @click="showAddModal = true">
        新增服务
      </el-button>
    </div>

    <el-table :data="services" style="width: 100%" stripe>
      <el-table-column prop="coverImage" label="封面" width="120">
        <template #default="{ row }">
          <el-image
            v-if="row.coverImage"
            :src="row.coverImage"
            :preview-src-list="[row.coverImage]"
            fit="cover"
            style="width: 60px; height: 60px"
          />
          <div v-else class="w-15 h-15 bg-slate-100 flex items-center justify-center rounded">
            <span class="text-slate-400 text-xl">📷</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="title" label="服务名称" />
      <el-table-column prop="sortOrder" label="排序" width="100" />
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="row.status === 'published' ? 'success' : 'warning'">
            {{ row.status === 'published' ? '已发布' : '草稿' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="180">
        <template #default="{ row }">
          <el-button type="primary" link @click="editService(row)">编辑</el-button>
          <el-button type="danger" link @click="deleteService(row.id, row.coverImage)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- Add/Edit Modal -->
    <el-dialog
      v-model="showAddModal"
      :title="editingService ? '编辑服务' : '新增服务'"
      width="600px"
      :close-on-click-modal="false"
    >
      <el-form :model="serviceForm" label-width="100px">
        <el-form-item label="服务名称" required>
          <el-input v-model="serviceForm.title" placeholder="请输入服务名称" />
        </el-form-item>

        <el-form-item label="封面图片">
          <ImageCropper 
            v-model="serviceForm.coverImage" 
            :width="300" 
            :height="300" 
            :aspect-ratio="[1, 1]"
          />
        </el-form-item>

        <el-form-item label="排序">
          <el-input-number v-model="serviceForm.sortOrder" :min="0" />
        </el-form-item>

        <el-form-item label="状态">
          <el-select v-model="serviceForm.status">
            <el-option label="发布" value="published" />
            <el-option label="草稿" value="draft" />
          </el-select>
        </el-form-item>

        <el-form-item label="简介">
          <el-input v-model="serviceForm.description" type="textarea" :rows="2" placeholder="请输入服务简介" />
        </el-form-item>

        <el-form-item label="内容" required>
          <el-input v-model="serviceForm.content" type="textarea" :rows="10" placeholder="请输入服务内容" />
        </el-form-item>
      </el-form>

      <template #footer>
        <div class="flex justify-end gap-3">
          <el-button @click="showAddModal = false">取消</el-button>
          <el-button type="primary" @click="handleSubmit">保存</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

useHead({
  title: '服务管理 - 后台管理'
})

definePageMeta({
  layout: 'admin'
})

const services = ref<any[]>([])
const showAddModal = ref(false)
const editingService = ref<any>(null)

const serviceForm = ref({
  title: '',
  description: '',
  coverImage: '',
  sortOrder: 1,
  status: 'published',
  content: ''
})

// 获取服务列表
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

// 编辑服务
const editService = (service: any) => {
  editingService.value = service
  serviceForm.value = {
    title: service.title,
    description: service.description || '',
    coverImage: service.coverImage || '',
    sortOrder: service.sortOrder || 1,
    status: service.status,
    content: service.content
  }
  showAddModal.value = true
}

// 删除服务
const deleteService = async (id: number, coverImage: string) => {
  try {
    await ElMessageBox.confirm('确定要删除这个服务吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    // 先删除图片
    if (coverImage) {
      try {
        await $fetch('/api/upload', {
          method: 'DELETE',
          body: { url: coverImage }
        })
      } catch (e) {
        console.error('删除图片失败:', e)
      }
    }
    
    await $fetch(`/api/services/${id}`, { method: 'DELETE' })
    ElMessage.success('删除成功!')
    await fetchServices()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除服务失败:', error)
    }
  }
}

// 提交表单
const handleSubmit = async () => {
  if (!serviceForm.value.title) {
    ElMessage.warning('请输入服务名称!')
    return
  }
  if (!serviceForm.value.content) {
    ElMessage.warning('请输入服务内容!')
    return
  }

  try {
    if (editingService.value) {
      await $fetch(`/api/services/${editingService.value.id}`, {
        method: 'PUT',
        body: {
          ...serviceForm.value,
          authorId: 1
        }
      })
    } else {
      await $fetch('/api/services', {
        method: 'POST',
        body: {
          ...serviceForm.value,
          authorId: 1
        }
      })
    }

    ElMessage.success('保存成功!')
    showAddModal.value = false
    editingService.value = null
    serviceForm.value = {
      title: '',
      description: '',
      coverImage: '',
      sortOrder: 1,
      status: 'published',
      content: ''
    }
    await fetchServices()
  } catch (error) {
    console.error('保存服务失败:', error)
    ElMessage.error('保存失败，请重试!')
  }
}

// 页面加载时获取数据
onMounted(() => {
  fetchServices()
})
</script>

<style scoped>
</style>