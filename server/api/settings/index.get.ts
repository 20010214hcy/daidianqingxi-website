import { prisma } from '~/server/utils/db'
import { successResponse, errorResponse } from '~/server/utils/response'

export default defineEventHandler(async (event) => {
  try {
    let setting = await prisma.siteSetting.findFirst()
    
    if (!setting) {
      setting = await prisma.siteSetting.create({
        data: {
          siteName: '带电清洗',
          siteSlogan: '专业工业清洗服务'
        }
      })
    }
    
    return successResponse(setting)
  } catch (error) {
    console.error('获取网站设置失败:', error)
    return errorResponse('获取网站设置失败')
  }
})