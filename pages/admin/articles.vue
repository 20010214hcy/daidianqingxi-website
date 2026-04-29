<template>
  <div class="p-6">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold text-slate-800">文章管理</h2>
      <el-button type="primary" @click="handleAdd">
        新增文章
      </el-button>
    </div>

    <el-card class="shadow-sm">
      <el-table :data="articles" stripe style="width: 100%">
        <el-table-column prop="title" label="标题" min-width="200" />
        <el-table-column prop="category" label="分类" width="120">
          <template #default="{ row }">
            {{ getCategoryLabel(row.category) }}
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 'published' ? 'success' : 'warning'">
              {{ getStatusLabel(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="创建时间" width="180">
          <template #default="{ row }">
            {{ formatDate(row.createdAt) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleEdit(row)">
              编辑
            </el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑文章' : '新增文章'"
      width="900px"
      :close-on-click-modal="false"
    >
      <el-form :model="articleForm" :rules="rules" ref="articleFormRef" label-width="100px">
        <el-form-item label="标题" prop="title">
          <el-input v-model="articleForm.title" placeholder="请输入标题" />
        </el-form-item>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="分类" prop="category">
              <el-select v-model="articleForm.category" placeholder="请选择分类">
                <el-option label="行业动态" value="news" />
                <el-option label="公司新闻" value="company" />
                <el-option label="技术分享" value="tech" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="状态" prop="status">
              <el-select v-model="articleForm.status" placeholder="请选择状态">
                <el-option label="发布" value="published" />
                <el-option label="草稿" value="draft" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="封面图">
          <ImageCropper
            v-model="articleForm.coverImage"
          />
        </el-form-item>

        <el-form-item label="摘要">
          <el-input
            v-model="articleForm.summary"
            type="textarea"
            :rows="2"
            placeholder="请输入摘要"
          />
        </el-form-item>

        <el-form-item label="内容" prop="content">
          <WangEditor
            v-model="articleForm.content"
          />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'

definePageMeta({
  layout: 'admin'
})

const articles = ref<any[]>([])
const dialogVisible = ref(false)
const isEdit = ref(false)
const editingArticle = ref<any>(null)
const articleFormRef = ref<FormInstance>()

const articleForm = reactive({
  title: '',
  category: 'news',
  status: 'published',
  summary: '',
  coverImage: '',
  content: ''
})

const rules: FormRules = {
  title: [{ required: true, message: '请输入标题', trigger: 'blur' }],
  content: [{ required: true, message: '请输入内容', trigger: 'blur' }]
}

const fetchArticles = async () => {
  try {
    const response = await $fetch('/api/articles?status=all')
    if (response.success) {
      articles.value = response.data.list || response.data || []
    }
  } catch (error) {
    console.error('获取文章列表失败:', error)
    ElMessage.error('获取文章列表失败')
  }
}

const handleAdd = () => {
  isEdit.value = false
  editingArticle.value = null
  Object.assign(articleForm, {
    title: '',
    category: 'news',
    status: 'published',
    summary: '',
    coverImage: '',
    content: ''
  })
  dialogVisible.value = true
}

const handleEdit = (row: any) => {
  isEdit.value = true
  editingArticle.value = row
  Object.assign(articleForm, {
    title: row.title,
    category: row.category,
    status: row.status,
    summary: row.summary || '',
    coverImage: row.coverImage || '',
    content: row.content
  })
  dialogVisible.value = true
}

const handleDelete = async (row: any) => {
  try {
    await ElMessageBox.confirm('确定要删除这篇文章吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })

    await $fetch(`/api/articles/${row.id}`, { method: 'DELETE' })
    
    if (row.coverImage) {
      try {
        await $fetch('/api/upload', {
          method: 'DELETE',
          body: { url: row.coverImage }
        })
      } catch (e) {
        console.error('删除图片失败:', e)
      }
    }

    ElMessage.success('删除成功')
    await fetchArticles()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除文章失败:', error)
      ElMessage.error('删除文章失败')
    }
  }
}

const handleSubmit = async () => {
  if (!articleFormRef.value) return

  try {
    await articleFormRef.value.validate()

    if (isEdit.value && editingArticle.value) {
      await $fetch(`/api/articles/${editingArticle.value.id}`, {
        method: 'PUT',
        body: {
          ...articleForm,
          authorId: 1
        }
      })

      if (
        editingArticle.value.coverImage &&
        editingArticle.value.coverImage !== articleForm.coverImage
      ) {
        try {
          await $fetch('/api/upload', {
            method: 'DELETE',
            body: { url: editingArticle.value.coverImage }
          })
        } catch (e) {
          console.error('删除旧图片失败:', e)
        }
      }
    } else {
      await $fetch('/api/articles', {
        method: 'POST',
        body: {
          ...articleForm,
          authorId: 1
        }
      })
    }

    dialogVisible.value = false
    ElMessage.success('保存成功')
    await fetchArticles()
  } catch (error) {
    if (error !== false) {
      console.error('保存文章失败:', error)
      ElMessage.error('保存文章失败')
    }
  }
}

const getCategoryLabel = (category: string) => {
  const labels: Record<string, string> = {
    'news': '行业动态',
    'company': '公司新闻',
    'tech': '技术分享'
  }
  return labels[category] || category
}

const getStatusLabel = (status: string) => {
  return status === 'published' ? '已发布' : '草稿'
}

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('zh-CN')
}

onMounted(() => {
  fetchArticles()
})
</script>
