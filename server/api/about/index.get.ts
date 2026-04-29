import { prisma } from '~/server/utils/db'
import { successResponse, errorResponse } from '~/server/utils/response'

export default defineEventHandler(async (event) => {
  try {
    let content = await prisma.aboutContent.findFirst()
    
    if (!content) {
      try {
        content = await prisma.aboutContent.create({
          data: {
            overviewTitle: '企业简介',
            overviewContent: '',
            cultureTitle: '企业文化',
            cultureItems: JSON.stringify([]),
            teamTitle: '专业团队',
            teamMembers: JSON.stringify([])
          }
        })
      } catch (e) {
        console.log('尝试创建失败，返回默认数据')
        content = {
          overviewTitle: '企业简介',
          overviewContent: '',
          cultureTitle: '企业文化',
          cultureItems: JSON.stringify([]),
          teamTitle: '专业团队',
          teamMembers: JSON.stringify([])
        }
      }
    }
    
    return successResponse(content)
  } catch (error) {
    console.error('获取关于我们内容失败:', error)
    return successResponse({
      overviewTitle: '企业简介',
      overviewContent: '',
      cultureTitle: '企业文化',
      cultureItems: JSON.stringify([]),
      teamTitle: '专业团队',
      teamMembers: JSON.stringify([])
    })
  }
})