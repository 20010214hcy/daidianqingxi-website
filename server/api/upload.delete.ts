import { join } from 'path'
import { existsSync, unlinkSync } from 'fs'
import { errorResponse, successResponse } from '~/server/utils/response'

const UPLOAD_DIR = join(process.cwd(), 'public', 'uploads')

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const { url } = body

    if (!url) {
      return errorResponse('请提供要删除的图片URL')
    }

    // 从 URL 中提取文件名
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
      console.log('图片已删除:', filePath)
      return successResponse({ message: '图片删除成功' })
    } else {
      console.log('图片不存在:', filePath)
      return successResponse({ message: '图片不存在' })
    }
  } catch (error) {
    console.error('删除图片失败:', error)
    return errorResponse('删除图片失败: ' + (error as any).message)
  }
})
