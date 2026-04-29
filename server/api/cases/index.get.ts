import { prisma } from '~/server/utils/db'
import { successResponse, paginatedResponse, errorResponse } from '~/server/utils/response'

export default defineEventHandler(async (event) => {
  try {
    const query = getQuery(event)
    const page = Number(query.page) || 1
    const pageSize = Number(query.pageSize) || 10
    const status = (query.status as string) || 'published'
    
    // 如果 status 是 'all'，不应用状态筛选
    const whereCondition = status === 'all' ? {} : { status }
    
    const [cases, total] = await Promise.all([
      prisma.projectCase.findMany({
        where: whereCondition,
        include: {
          author: {
            select: {
              id: true,
              username: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.projectCase.count({ where: whereCondition }),
    ])
    
    return paginatedResponse(cases, total, page, pageSize)
  } catch (error) {
    console.error('获取案例列表失败:', error)
    return errorResponse('获取案例列表失败')
  }
})
