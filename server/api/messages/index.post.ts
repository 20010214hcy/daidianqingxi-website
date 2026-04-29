import { prisma } from '~/server/utils/db'
import { successResponse, errorResponse } from '~/server/utils/response'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    
    const { name, phone, email, company, subject, content } = body
    
    if (!name || !phone || !content) {
      return errorResponse('姓名、电话和留言内容不能为空', 400)
    }
    
    const message = await prisma.message.create({
      data: {
        name,
        phone,
        email,
        company,
        subject,
        content,
        status: 'pending',
      },
    })
    
    return successResponse(message, '留言提交成功，我们会尽快与您联系')
  } catch (error) {
    console.error('提交留言失败:', error)
    return errorResponse('提交留言失败')
  }
})
