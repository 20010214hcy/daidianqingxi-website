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
      console.log('文章图片已删除:', filePath)
    }
  } catch (error) {
    console.error('删除文章图片失败:', error)
  }
}

export default defineEventHandler(async (event) => {
  try {
    const id = Number(getRouterParam(event, 'id'))
    
    if (!id) {
      return errorResponse('文章ID不能为空', 400)
    }
    
    // 先获取文章信息，以便删除图片
    const article = await prisma.article.findUnique({
      where: { id }
    })
    
    // 删除封面图片
    if (article?.coverImage) {
      deleteImageFile(article.coverImage)
    }
    
    await prisma.article.delete({
      where: { id },
    })
    
    return successResponse(null, '文章删除成功')
  } catch (error) {
    console.error('删除文章失败:', error)
    return errorResponse('删除文章失败')
  }
})
