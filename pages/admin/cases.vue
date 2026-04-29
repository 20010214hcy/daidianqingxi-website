<template>
  <div>
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold text-slate-800">案例管理</h2>
      <el-button type="primary" @click="handleAdd">
        新增案例
      </el-button>
    </div>

    <el-table :data="cases" style="width: 100%" stripe>
      <el-table-column label="封面" width="120">
        <template #default="{ row }">
          <img v-if="row.coverImage" :src="row.coverImage" class="w-20 h-12 object-cover rounded" />
          <span v-else class="text-slate-400">无封面</span>
        </template>
      </el-table-column>
      <el-table-column prop="title" label="项目名称" min-width="200" />
      <el-table-column prop="location" label="地点" />
      <el-table-column prop="clientName" label="客户名称" />
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="row.status === 'published' ? 'success' : 'warning'">
            {{ row.status === 'published' ? '已发布' : '草稿' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="180">
        <template #default="{ row }">
          <el-button type="primary" link @click="handleEdit(row)">编辑</el-button>
          <el-button type="danger" link @click="handleDelete(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- Add/Edit Modal -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑案例' : '新增案例'"
      width="600px"
      :close-on-click-modal="false"
    >
      <el-form :model="caseForm" :rules="rules" ref="caseFormRef" label-width="100px">
        <el-form-item label="项目名称" prop="title">
          <el-input v-model="caseForm.title" placeholder="请输入项目名称" />
        </el-form-item>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="客户名称">
              <el-input v-model="caseForm.clientName" placeholder="请输入客户名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="地点">
              <el-input v-model="caseForm.location" placeholder="请输入地点" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="状态" prop="status">
          <el-select v-model="caseForm.status">
            <el-option label="发布" value="published" />
            <el-option label="草稿" value="draft" />
          </el-select>
        </el-form-item>

        <el-form-item label="封面图">
          <ImageCropper
            v-model="caseForm.coverImage"
          />
        </el-form-item>

        <el-form-item label="简介">
          <el-input v-model="caseForm.description" type="textarea" :rows="2" placeholder="请输入简介" />
        </el-form-item>

        <el-form-item label="内容" prop="content">
          <el-input v-model="caseForm.content" type="textarea" :rows="10" placeholder="请输入内容" />
        </el-form-item>
      </el-form>

      <template #footer>
        <div class="flex justify-end gap-3">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSubmit">保存</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'

useHead({
  title: '案例管理 - 后台管理'
})

definePageMeta({
  layout: 'admin'
})

const cases = ref<any[]>([])
const dialogVisible = ref(false)
const isEdit = ref(false)
const editingCase = ref<any>(null)
const caseFormRef = ref<FormInstance>()

const caseForm = reactive({
  title: '',
  description: '',
  clientName: '',
  location: '',
  status: 'published',
  coverImage: '',
  content: ''
})

const rules: FormRules = {
  title: [{ required: true, message: '请输入项目名称', trigger: 'blur' }],
  content: [{ required: true, message: '请输入内容', trigger: 'blur' }]
}

const fetchCases = async () => {
  try {
    const response = await $fetch('/api/cases?status=all')
    if (response.success) {
      cases.value = response.data.list || response.data || []
    }
  } catch (error) {
    console.error('获取案例列表失败:', error)
    ElMessage.error('获取案例列表失败')
  }
}

const handleAdd = () => {
  isEdit.value = false
  editingCase.value = null
  Object.assign(caseForm, {
    title: '',
    description: '',
    clientName: '',
    location: '',
    status: 'published',
    coverImage: '',
    content: ''
  })
  dialogVisible.value = true
}

const handleEdit = (caseItem: any) => {
  isEdit.value = true
  editingCase.value = caseItem
  Object.assign(caseForm, {
    title: caseItem.title,
    description: caseItem.description || '',
    clientName: caseItem.clientName || '',
    location: caseItem.location || '',
    status: caseItem.status,
    coverImage: caseItem.coverImage || '',
    content: caseItem.content
  })
  dialogVisible.value = true
}

const handleDelete = async (caseItem: any) => {
  try {
    await ElMessageBox.confirm('确定要删除这个案例吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    await $fetch(`/api/cases/${caseItem.id}`, { method: 'DELETE' })
    ElMessage.success('删除成功!')
    await fetchCases()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除案例失败:', error)
    }
  }
}

const handleSubmit = async () => {
  if (!caseFormRef.value) return
  
  await caseFormRef.value.validate(async (valid) => {
    if (valid) {
      try {
        if (isEdit.value && editingCase.value) {
          await $fetch(`/api/cases/${editingCase.value.id}`, {
            method: 'PUT',
            body: {
              ...caseForm,
              authorId: 1
            }
          })
        } else {
          await $fetch('/api/cases', {
            method: 'POST',
            body: {
              ...caseForm,
              authorId: 1
            }
          })
        }
        
        ElMessage.success('保存成功!')
        dialogVisible.value = false
        isEdit.value = false
        editingCase.value = null
        await fetchCases()
      } catch (error) {
        console.error('保存案例失败:', error)
        ElMessage.error('保存失败，请重试!')
      }
    }
  })
}

onMounted(() => {
  fetchCases()
})
</script>

<style scoped>
</style>
