import { prisma } from '~/server/utils/db'
import { successResponse, errorResponse } from '~/server/utils/response'

export default defineEventHandler(async (event) => {
  try {
    const query = getQuery(event)
    const status = (query.status as string) || 'published'
    
    const services = await prisma.service.findMany({
      where: { status },
      include: {
        author: {
          select: {
            id: true,
            username: true,
          },
        },
      },
      orderBy: [
        { sortOrder: 'asc' },
        { createdAt: 'desc' },
      ],
    })
    
    return successResponse(services)
  } catch (error) {
    console.error('获取服务列表失败:', error)
    return errorResponse('获取服务列表失败')
  }
})
