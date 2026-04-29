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
      console.log('服务图片已删除:', filePath)
    }
  } catch (error) {
    console.error('删除服务图片失败:', error)
  }
}

export default defineEventHandler(async (event) => {
  try {
    const id = Number(getRouterParam(event, 'id'))
    
    if (!id) {
      return errorResponse('服务ID不能为空', 400)
    }
    
    // 先获取服务信息，以便删除图片
    const service = await prisma.service.findUnique({
      where: { id }
    })
    
    // 删除图片
    if (service?.coverImage) {
      deleteImageFile(service.coverImage)
    }
    
    await prisma.service.delete({
      where: { id },
    })
    
    return successResponse(null, '服务删除成功')
  } catch (error) {
    console.error('删除服务失败:', error)
    return errorResponse('删除服务失败')
  }
})
