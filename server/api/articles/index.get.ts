import { prisma } from '~/server/utils/db'
import { successResponse, paginatedResponse, errorResponse } from '~/server/utils/response'

export default defineEventHandler(async (event) => {
  try {
    const query = getQuery(event)
    const page = Number(query.page) || 1
    const pageSize = Number(query.pageSize) || 10
    const category = query.category as string
    const status = (query.status as string) || 'published'
    
    const where: any = {}
    if (status !== 'all') {
      where.status = status
    }
    if (category) {
      where.category = category
    }
    
    const [articles, total] = await Promise.all([
      prisma.article.findMany({
        where,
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
      prisma.article.count({ where }),
    ])
    
    return paginatedResponse(articles, total, page, pageSize)
  } catch (error) {
    console.error('获取文章列表失败:', error)
    return errorResponse('获取文章列表失败')
  }
})
