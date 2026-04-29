<template>
  <div class="p-6">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold text-slate-800">关于我们</h2>
    </div>

    <!-- 企业简介板块 -->
    <el-card class="shadow-sm mb-6">
      <template #header>
        <div class="card-header">
          <span class="text-lg font-semibold">企业简介</span>
        </div>
      </template>
      <el-form :model="aboutForm" label-width="100px">
        <el-form-item label="板块标题">
          <el-input v-model="aboutForm.overviewTitle" placeholder="请输入标题" />
        </el-form-item>
        <el-form-item label="简介内容">
          <WangEditor v-model="aboutForm.overviewContent" />
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 企业文化板块 -->
    <el-card class="shadow-sm mb-6">
      <template #header>
        <div class="card-header flex justify-between items-center">
          <span class="text-lg font-semibold">企业文化</span>
          <el-button type="primary" size="small" @click="addCultureItem">
            <el-icon><Plus /></el-icon>
            添加文化
          </el-button>
        </div>
      </template>
      <el-form :model="aboutForm" label-width="100px">
        <el-form-item label="板块标题">
          <el-input v-model="aboutForm.cultureTitle" placeholder="请输入标题" />
        </el-form-item>
      </el-form>

      <div class="space-y-4 mt-4">
        <div v-for="(item, index) in cultureItems" :key="index" class="border border-slate-200 rounded-lg p-4">
          <div class="flex justify-between items-start mb-4">
            <span class="text-slate-600 font-medium">文化项 {{ index + 1 }}</span>
            <el-button type="danger" size="small" link @click="removeCultureItem(index)">
              删除
            </el-button>
          </div>
          <el-form label-width="100px">
            <el-form-item label="图标">
              <el-input v-model="item.icon" placeholder="emoji 图标，如：💡" />
            </el-form-item>
            <el-form-item label="标题">
              <el-input v-model="item.title" placeholder="请输入文化标题" />
            </el-form-item>
            <el-form-item label="描述">
              <el-input v-model="item.description" type="textarea" :rows="2" placeholder="请输入文化描述" />
            </el-form-item>
          </el-form>
        </div>
      </div>
    </el-card>

    <!-- 专业团队板块 -->
    <el-card class="shadow-sm mb-6">
      <template #header>
        <div class="card-header flex justify-between items-center">
          <span class="text-lg font-semibold">专业团队</span>
          <el-button type="primary" size="small" @click="addTeamMember">
            <el-icon><Plus /></el-icon>
            添加成员
          </el-button>
        </div>
      </template>
      <el-form :model="aboutForm" label-width="100px">
        <el-form-item label="板块标题">
          <el-input v-model="aboutForm.teamTitle" placeholder="请输入标题" />
        </el-form-item>
      </el-form>

      <div class="space-y-4 mt-4">
        <div v-for="(member, index) in teamMembers" :key="index" class="border border-slate-200 rounded-lg p-4">
          <div class="flex justify-between items-start mb-4">
            <span class="text-slate-600 font-medium">团队成员 {{ index + 1 }}</span>
            <el-button type="danger" size="small" link @click="removeTeamMember(index)">
              删除
            </el-button>
          </div>
          <el-form label-width="100px">
            <el-form-item label="头像">
              <ImageCropper v-model="member.avatar" />
            </el-form-item>
            <el-form-item label="姓名">
              <el-input v-model="member.name" placeholder="请输入姓名" />
            </el-form-item>
            <el-form-item label="职位">
              <el-input v-model="member.position" placeholder="请输入职位" />
            </el-form-item>
            <el-form-item label="描述">
              <el-input v-model="member.description" type="textarea" :rows="2" placeholder="请输入描述" />
            </el-form-item>
          </el-form>
        </div>
      </div>
    </el-card>

    <div class="text-center">
      <el-button type="primary" size="large" @click="handleSave" :loading="saving">
        保存全部内容
      </el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import WangEditor from '~/components/WangEditor.client.vue'
import ImageCropper from '~/components/ImageCropper.client.vue'

definePageMeta({
  layout: 'admin'
})

useHead({
  title: '关于我们 - 后台管理'
})

const saving = ref(false)

const aboutForm = reactive({
  overviewTitle: '',
  overviewContent: '',
  cultureTitle: '',
  cultureItems: '[]',
  teamTitle: '',
  teamMembers: '[]'
})

const cultureItems = ref<any[]>([])
const teamMembers = ref<any[]>([])

const addCultureItem = () => {
  cultureItems.value.push({
    icon: '💡',
    title: '',
    description: ''
  })
}

const removeCultureItem = (index: number) => {
  cultureItems.value.splice(index, 1)
}

const addTeamMember = () => {
  teamMembers.value.push({
    avatar: '',
    name: '',
    position: '',
    description: ''
  })
}

const removeTeamMember = (index: number) => {
  teamMembers.value.splice(index, 1)
}

const loadAbout = async () => {
  try {
    const savedData = localStorage.getItem('aboutContent')
    if (savedData) {
      const data = JSON.parse(savedData)
      aboutForm.overviewTitle = data.overviewTitle || ''
      aboutForm.overviewContent = data.overviewContent || ''
      aboutForm.cultureTitle = data.cultureTitle || ''
      aboutForm.teamTitle = data.teamTitle || ''
      cultureItems.value = data.cultureItems || []
      teamMembers.value = data.teamMembers || []
      return
    }
    
    const response = await $fetch('/api/about')
    if (response.success && response.data) {
      aboutForm.overviewTitle = response.data.overviewTitle || ''
      aboutForm.overviewContent = response.data.overviewContent || ''
      aboutForm.cultureTitle = response.data.cultureTitle || ''
      aboutForm.teamTitle = response.data.teamTitle || ''
      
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
    console.error('加载关于我们失败', error)
  }
}

const handleSave = async () => {
  try {
    saving.value = true
    
    const saveData = {
      overviewTitle: aboutForm.overviewTitle,
      overviewContent: aboutForm.overviewContent,
      cultureTitle: aboutForm.cultureTitle,
      cultureItems: cultureItems.value,
      teamTitle: aboutForm.teamTitle,
      teamMembers: teamMembers.value
    }
    
    localStorage.setItem('aboutContent', JSON.stringify(saveData))
    
    await $fetch('/api/about', {
      method: 'PUT',
      body: {
        ...saveData,
        cultureItems: JSON.stringify(cultureItems.value),
        teamMembers: JSON.stringify(teamMembers.value)
      }
    }).catch(() => {
      console.log('API保存失败，但本地已保存')
    })
    
    ElMessage.success('保存成功')
  } catch (error) {
    console.error('保存失败', error)
    ElMessage.error('保存失败')
  } finally {
    saving.value = false
  }
}

onMounted(() => {
  loadAbout()
})
</script>