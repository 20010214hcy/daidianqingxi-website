import { join } from 'path'
import { existsSync, unlinkSync } from 'fs'
import { prisma } from '~/server/utils/db'
import { successResponse, errorResponse } from '~/server/utils/response'

const UPLOAD_DIR = join(process.cwd(), 'public', 'uploads')

// 删除图片文件
const deleteImageFile = (url: string) => {
  if (!url) return
  
  try {
    let fileName = url
    if (fileName.startsWith('/uploads/')) {
      fileName = fileName.substring('/uploads/'.length)
    }
    if (fileName.includes('?')) {
      fileName = fileName.split('?')[0]
    }
    
    const filePath = join(UPLOAD_DIR, fileName)
    if (existsSync(filePath)) {
      unlinkSync(filePath)
      console.log('案例图片已删除:', filePath)
    }
  } catch (error) {
    console.error('删除案例图片失败:', error)
  }
}

export default defineEventHandler(async (event) => {
  try {
    const id = Number(getRouterParam(event, 'id'))
    
    if (!id) {
      return errorResponse('案例ID不能为空', 400)
    }
    
    // 先获取案例信息，以便删除图片
    const projectCase = await prisma.projectCase.findUnique({
      where: { id }
    })
    
    // 删除封面图片
    if (projectCase?.coverImage) {
      deleteImageFile(projectCase.coverImage)
    }
    // 删除其他图片（如果有）
    if (projectCase?.images) {
      deleteImageFile(projectCase.images)
    }
    
    await prisma.projectCase.delete({
      where: { id },
    })
    
    return successResponse(null, '案例删除成功')
  } catch (error) {
    console.error('删除案例失败:', error)
    return errorResponse('删除案例失败')
  }
})
