import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('开始初始化数据...')

  // 创建管理员用户
  const existingAdmin = await prisma.user.findUnique({
    where: { username: 'admin' }
  })

  let admin
  if (!existingAdmin) {
    admin = await prisma.user.create({
      data: {
        username: 'admin',
        password: 'admin123', // 在实际使用中应该加密密码
        email: 'admin@example.com',
        role: 'admin'
      }
    })
    console.log('创建管理员用户:', admin)
  } else {
    admin = existingAdmin
    console.log('管理员用户已存在')
  }

  // 创建一些测试文章
  const existingArticles = await prisma.article.count()
  if (existingArticles === 0) {
    const testArticles = [
      {
        title: '带电清洗技术介绍',
        summary: '详细介绍带电清洗技术的原理和应用场景',
        content: '<h2>带电清洗技术</h2><p>带电清洗技术是一种先进的电力设备维护方法...</p>',
        category: 'tech',
        status: 'published',
        authorId: 1
      },
      {
        title: '公司成功完成大型变电站清洗项目',
        summary: '近日，我公司成功完成某大型变电站的带电清洗项目',
        content: '<h2>项目完成</h2><p>我公司技术团队经过多日奋战，成功完成了...</p>',
        category: 'company',
        status: 'published',
        authorId: 1
      },
      {
        title: '电力设备维护行业发展趋势',
        summary: '分析当前电力设备维护行业的发展趋势',
        content: '<h2>行业趋势</h2><p>随着电力行业的发展，带电清洗技术越来越受到重视...</p>',
        category: 'news',
        status: 'published',
        authorId: 1
      }
    ]

    for (const article of testArticles) {
      await prisma.article.create({
        data: article
      })
    }
    console.log('创建测试文章完成')
  } else {
    console.log('文章数据已存在，跳过')
  }

  // 创建测试服务
  const existingServices = await prisma.service.count()
  if (existingServices === 0) {
    const testServices = [
      {
        title: '变电站带电清洗',
        description: '专业的变电站带电清洗服务，确保设备安全运行',
        content: '<h2>变电站带电清洗</h2><p>我们提供专业的变电站带电清洗服务...</p>',
        icon: '⚡',
        sortOrder: 1,
        authorId: 1
      },
      {
        title: '工业设备清洗',
        description: '各类工业设备的专业清洗服务',
        content: '<h2>工业设备清洗</h2><p>我们为各类工业设备提供专业清洗服务...</p>',
        icon: '🔧',
        sortOrder: 2,
        authorId: 1
      },
      {
        title: '高压清洗',
        description: '高压水射流清洗技术，高效清洁',
        content: '<h2>高压清洗</h2><p>我们采用先进的高压清洗技术...</p>',
        icon: '💧',
        sortOrder: 3,
        authorId: 1
      }
    ]

    for (const service of testServices) {
      await prisma.service.create({
        data: service
      })
    }
    console.log('创建测试服务完成')
  } else {
    console.log('服务数据已存在，跳过')
  }

  // 创建测试案例
  const existingCases = await prisma.projectCase.count()
  if (existingCases === 0) {
    const testCases = [
      {
        title: '南方电网某变电站清洗项目',
        description: '成功完成南方电网某500kV变电站的带电清洗工程',
        content: '<h2>项目介绍</h2><p>项目位于广东省，是一项重要的变电站清洗工程...</p>',
        coverImage: '',
        location: '广东省',
        endDate: new Date('2024-01-15'),
        authorId: 1,
        status: 'published'
      },
      {
        title: '某石化企业设备清洗',
        description: '为某大型石化企业提供全套工业设备清洗服务',
        content: '<h2>项目介绍</h2><p>我们为该石化企业提供了全套设备清洗服务...</p>',
        coverImage: '',
        location: '江苏省',
        endDate: new Date('2024-02-20'),
        authorId: 1,
        status: 'published'
      }
    ]

    for (const testCase of testCases) {
      await prisma.projectCase.create({
        data: testCase
      })
    }
    console.log('创建测试案例完成')
  } else {
    console.log('案例数据已存在，跳过')
  }

  console.log('✅ 数据初始化完成！')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
