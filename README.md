# 带电清洗企业官网

基于 Nuxt 3 + Vue 3 + TypeScript + Tailwind CSS + Prisma 开发的完整企业官网项目，包含前端展示、后端 API 和后台管理功能。

## 技术栈

- **前端框架**: Nuxt 3 (Vue 3)
- **开发语言**: TypeScript
- **样式框架**: Tailwind CSS
- **后端服务**: Nitro (Nuxt 内置)
- **数据库 ORM**: Prisma
- **数据库**: MySQL
- **其他**: XSS 防护、统一响应格式

## 功能特性

### 前端官网
- ✅ 响应式设计，适配 PC 和移动端
- ✅ 工业科技风格 UI
- ✅ 首页（轮播、优势、服务、案例、新闻）
- ✅ 关于我们（企业简介、文化、团队）
- ✅ 服务项目（详细服务介绍）
- ✅ 工程案例（案例展示）
- ✅ 新闻资讯（新闻列表）
- ✅ 联系我们（在线留言表单）

### 后端 API
- ✅ RESTful 风格接口
- ✅ 统一响应格式
- ✅ XSS 安全过滤
- ✅ 文章管理 API
- ✅ 案例管理 API
- ✅ 服务管理 API
- ✅ 留言管理 API
- ✅ 支持后续小程序接入

### 后台管理
- ✅ 仪表盘（数据统计）
- ✅ 文章管理（增删改查）
- ✅ 案例管理（增删改查）
- ✅ 服务管理（增删改查）
- ✅ 留言管理（查看/回复/删除）

## 项目结构

```
daidianqingxigw/
├── assets/
│   └── css/
│       └── main.css          # 主样式文件
├── components/
│   ├── Header.vue            # 头部导航组件
│   └── Footer.vue            # 底部组件
├── layouts/
│   ├── default.vue           # 默认布局
│   └── admin.vue             # 后台管理布局
├── pages/
│   ├── index.vue             # 首页
│   ├── about.vue             # 关于我们
│   ├── services.vue          # 服务项目
│   ├── cases.vue             # 工程案例
│   ├── news.vue              # 新闻资讯
│   ├── contact.vue           # 联系我们
│   └── admin/                # 后台管理页面
│       ├── index.vue
│       ├── articles.vue
│       ├── cases.vue
│       ├── services.vue
│       └── messages.vue
├── server/
│   ├── api/                  # API 接口
│   │   ├── articles/
│   │   ├── cases/
│   │   ├── services/
│   │   └── messages/
│   └── utils/
│       ├── db.ts             # Prisma 数据库工具
│       ├── xss.ts            # XSS 过滤工具
│       └── response.ts       # 统一响应工具
├── prisma/
│   └── schema.prisma         # 数据库模型
├── nuxt.config.ts            # Nuxt 配置
├── tailwind.config.js        # Tailwind 配置
├── tsconfig.json             # TypeScript 配置
├── package.json
└── README.md
```

## 快速开始

### 环境要求

- Node.js >= 18
- MySQL >= 8.0
- npm 或 yarn 或 pnpm

### 安装依赖

```bash
npm install
```

### 配置数据库

1. 复制环境变量文件：
```bash
cp .env.example .env
```

2. 修改 `.env` 文件中的数据库配置：
```env
DATABASE_URL="mysql://用户名:密码@localhost:3306/数据库名?schema=public"
JWT_SECRET="your-secret-key-change-in-production"
```

3. 创建数据库（在 MySQL 中执行）：
```sql
CREATE DATABASE daidianqingxi CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 初始化 Prisma

```bash
# 生成 Prisma Client
npm run db:generate

# 推送数据库 schema
npm run db:push
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000 查看网站。

### 访问后台管理

访问 http://localhost:3000/admin 进入后台管理。

## 数据库模型

### User (用户表)
- 后台管理员用户

### Article (文章新闻表)
- 标题、内容、摘要、封面图、分类、状态、浏览量等

### ProjectCase (工程案例表)
- 项目名称、描述、内容、封面图、客户、位置等

### Service (产品服务表)
- 服务名称、描述、内容、封面图、图标、排序等

### Message (留言表单表)
- 姓名、电话、邮箱、公司、主题、内容、状态、回复等

## 可用命令

```bash
# 开发模式
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview

# 生成 Prisma Client
npm run db:generate

# 推送数据库 schema
npm run db:push

# 创建数据库迁移
npm run db:migrate

# 打开 Prisma Studio
npm run db:studio
```

## API 接口文档

### 文章接口

- `GET /api/articles` - 获取文章列表
- `GET /api/articles/:id` - 获取文章详情
- `POST /api/articles` - 创建文章
- `PUT /api/articles/:id` - 更新文章
- `DELETE /api/articles/:id` - 删除文章

### 案例接口

- `GET /api/cases` - 获取案例列表
- `GET /api/cases/:id` - 获取案例详情
- `POST /api/cases` - 创建案例
- `PUT /api/cases/:id` - 更新案例
- `DELETE /api/cases/:id` - 删除案例

### 服务接口

- `GET /api/services` - 获取服务列表
- `GET /api/services/:id` - 获取服务详情
- `POST /api/services` - 创建服务
- `PUT /api/services/:id` - 更新服务
- `DELETE /api/services/:id` - 删除服务

### 留言接口

- `GET /api/messages` - 获取留言列表
- `POST /api/messages` - 提交留言
- `PUT /api/messages/:id` - 处理留言（回复/状态）
- `DELETE /api/messages/:id` - 删除留言

## 部署

### 环境变量

在生产环境中，确保配置以下环境变量：

- `DATABASE_URL` - 数据库连接字符串
- `JWT_SECRET` - JWT 密钥（生产环境请使用强密码）
- `NUXT_PUBLIC_API_BASE` - API 基础地址（可选）

### 使用 PM2 部署

```bash
# 构建项目
npm run build

# 使用 PM2 启动
pm2 start ecosystem.config.js
```

### Docker 部署

可以创建 Dockerfile 和 docker-compose.yml 进行容器化部署。

## 开发指南

### 添加新的 API 接口

在 `server/api/` 目录下创建新的接口文件，使用 Nuxt 的文件路由系统。

### 添加新页面

在 `pages/` 目录下创建新的 Vue 文件，自动生成路由。

### 自定义 Tailwind 配置

修改 `tailwind.config.js` 文件，添加自定义颜色、字体等。

### 数据库修改

1. 修改 `prisma/schema.prisma`
2. 运行 `npm run db:generate`
3. 运行 `npm run db:push` 或 `npm run db:migrate`

## 注意事项

1. **生产环境**请务必修改 `JWT_SECRET` 为强密码
2. 建议配置 **HTTPS** 确保数据传输安全
3. 定期备份数据库
4. 建议添加用户认证和权限管理到后台
5. 富文本内容会经过 XSS 过滤，请确保内容安全

## 许可证

MIT

## 联系方式

如有问题，欢迎提交 Issue。
