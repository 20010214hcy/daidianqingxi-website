const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  console.log('正在删除旧的 AboutContent 表...')
  
  try {
    await prisma.$executeRaw`DROP TABLE IF EXISTS AboutContent`
    console.log('旧表已删除')
  } catch (e) {
    console.log('删除表时出错，可能表不存在:', e.message)
  }
  
  console.log('重新推送数据库结构...')
  // 这个脚本只是清理，实际迁移需要手动运行 prisma db push
  console.log('请手动运行: npx prisma db push')
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
