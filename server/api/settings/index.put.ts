import { prisma } from '~/server/utils/db'
import { successResponse, errorResponse } from '~/server/utils/response'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    
    let setting = await prisma.siteSetting.findFirst()
    
    if (setting) {
      setting = await prisma.siteSetting.update({
        where: { id: setting.id },
        data: body
      })
    } else {
      setting = await prisma.siteSetting.create({
        data: body
      })
    }
    
    return successResponse(setting)
  } catch (error) {
    console.error('更新网站设置失败:', error)
    return errorResponse('更新网站设置失败')
  }
})