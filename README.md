# AI 无界学院 (AI Boundless Academy)

一个基于 **Next.js 16 + Prisma 7 + PostgreSQL** 构建的 AI 垂直知识库平台，涵盖文章、快讯、视频、项目库、社区、课程、资源、专栏等完整功能模块。

## 项目预览

| 模块 | 说明 |
|------|------|
| 首页 | 聚合展示热门文章、快讯、项目等 |
| 文章系统 | 深度技术文章，支持 Markdown 渲染、目录导航 |
| 快讯系统 | AI 行业实时快讯，支持情感分析（利好/利空/中性） |
| 视频系统 | 支持 YouTube / Bilibili 嵌入播放 |
| AI 项目库 | 收录 AI 公司和产品，含融资记录 |
| 社区系统 | 话题讨论、帖子发布、嵌套评论 |
| 课程系统 | 在线课程，章节管理 |
| 资源库 | 工具、论文、数据集、教程等资源收录 |
| 专栏系统 | 认证作者的内容专栏 |
| 管理后台 | 用户管理、内容审核 |

## 技术栈

### 前端

| 技术 | 版本 | 说明 |
|------|------|------|
| Next.js | 16.1.6 | React 全栈框架（App Router + Turbopack） |
| React | 19.2.3 | UI 库 |
| TypeScript | 5.x | 类型安全 |
| Tailwind CSS | 4.x | 原子化 CSS 框架 |
| Radix UI | 1.4.3 | 无障碍 UI 原语组件 |
| shadcn/ui | - | 基于 Radix 的组件库 |
| TanStack Query | 5.90 | 数据请求与缓存 |
| Zustand | 5.0 | 轻量级状态管理 |
| Lucide React | 0.563 | 图标库 |
| React Markdown | 10.1 | Markdown 渲染 |
| Recharts | 3.7 | 图表库 |
| next-themes | 0.4 | 深色/浅色主题切换 |
| Sonner | 2.0 | Toast 通知组件 |
| cmdk | 1.1 | 命令面板组件 |
| date-fns | 4.1 | 日期处理 |

### 后端

| 技术 | 版本 | 说明 |
|------|------|------|
| Next.js API Routes | 16.x | RESTful API |
| Prisma | 7.3 | ORM 数据库工具 |
| PostgreSQL | 15+ | 关系型数据库 |
| @prisma/adapter-pg | 7.3 | Prisma PostgreSQL 驱动适配器 |
| NextAuth.js | 5.0-beta | 身份认证（支持 OAuth + 密码登录） |
| bcryptjs | 3.0 | 密码加密 |
| Zod | 4.3 | 数据校验 |

## 项目结构

```
ai-boundless-academy/
├── prisma/
│   ├── schema.prisma             # 数据库模型定义
│   └── seed.ts                   # 种子数据脚本
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── (auth)/               # 认证页面（登录、注册）
│   │   ├── (main)/               # 主站页面
│   │   │   ├── page.tsx          # 首页
│   │   │   ├── articles/         # 文章列表 & 详情
│   │   │   ├── news/             # 快讯时间线
│   │   │   ├── videos/           # 视频列表 & 播放
│   │   │   ├── projects/         # AI 项目库
│   │   │   ├── community/        # 社区讨论
│   │   │   ├── courses/          # 课程列表 & 详情
│   │   │   ├── resources/        # 资源库
│   │   │   ├── columns/          # 专栏
│   │   │   └── search/           # 全站搜索
│   │   ├── admin/                # 管理后台
│   │   └── api/                  # API 路由（共 20+ 接口）
│   ├── components/               # React 组件
│   │   ├── ui/                   # shadcn/ui 基础组件（20+）
│   │   ├── layout/               # 布局组件（Header, Footer, Sidebar）
│   │   ├── shared/               # 通用组件（点赞、分享、分页、搜索）
│   │   ├── article/              # 文章组件（卡片、列表、Markdown、目录）
│   │   ├── community/            # 社区组件（帖子、评论树、话题侧栏）
│   │   ├── news/                 # 快讯组件（卡片、时间线）
│   │   ├── project/              # 项目组件（卡片、筛选器）
│   │   └── providers.tsx         # 全局 Provider
│   ├── lib/                      # 工具库
│   │   ├── auth.ts               # NextAuth 配置
│   │   ├── prisma.ts             # Prisma 客户端实例
│   │   ├── utils.ts              # 通用工具函数
│   │   ├── constants.ts          # 常量定义
│   │   └── validations/          # Zod 校验规则
│   ├── hooks/                    # 自定义 Hooks
│   │   ├── use-current-user.ts   # 当前用户
│   │   ├── use-debounce.ts       # 防抖
│   │   └── use-infinite-scroll.ts # 无限滚动
│   ├── stores/                   # Zustand 状态管理
│   │   └── use-ui-store.ts       # UI 状态
│   ├── types/                    # TypeScript 类型定义
│   └── middleware.ts             # Next.js 中间件
├── next.config.ts                # Next.js 配置
├── components.json               # shadcn/ui 配置
├── package.json
└── tsconfig.json
```

## 数据库模型

项目共包含 **17 个数据模型**：

```
用户系统        User / Account / Session / VerificationToken
内容系统        Article / Category / Tag
快讯系统        NewsFlash
视频系统        Video
社区系统        Topic / Post / Comment
专栏系统        Column
AI 项目库       AIProject / Funding
课程系统        Course / Chapter
资源库          Resource
互动系统        Like / Bookmark / Follow
```

## API 接口

| 模块 | 路由 | 方法 | 说明 |
|------|------|------|------|
| 文章 | `/api/articles` | GET/POST | 文章列表（游标分页）、创建文章 |
| 文章 | `/api/articles/[id]` | GET/PUT/DELETE | 文章详情、编辑、删除 |
| 快讯 | `/api/news` | GET/POST | 快讯列表（情感筛选）、发布快讯 |
| 视频 | `/api/videos` | GET | 视频列表 |
| 视频 | `/api/videos/[id]` | GET | 视频详情（自动增加播放量） |
| 项目 | `/api/projects` | GET | 项目列表（融资阶段筛选） |
| 项目 | `/api/projects/[slug]` | GET | 项目详情（含融资记录） |
| 课程 | `/api/courses` | GET | 课程列表 |
| 课程 | `/api/courses/[courseId]` | GET | 课程详情（含章节） |
| 资源 | `/api/resources` | GET | 资源列表（类型筛选） |
| 专栏 | `/api/columns` | GET | 专栏列表 |
| 专栏 | `/api/columns/[slug]` | GET | 专栏详情 |
| 社区 | `/api/topics` | GET | 话题列表 |
| 社区 | `/api/posts` | GET/POST | 帖子列表、发帖 |
| 社区 | `/api/posts/[id]` | GET | 帖子详情 |
| 评论 | `/api/comments` | GET/POST | 评论列表、发表评论 |
| 点赞 | `/api/likes` | POST/DELETE | 点赞/取消点赞 |
| 关注 | `/api/follow` | POST/DELETE | 关注/取消关注 |
| 搜索 | `/api/search` | GET | 全站搜索 |
| 认证 | `/api/auth/register` | POST | 用户注册 |
| 认证 | `/api/auth/[...nextauth]` | GET/POST | NextAuth 认证 |
| 管理 | `/api/admin/users` | GET | 用户管理（仅管理员） |

## 快速开始

### 环境要求

- **Node.js** >= 18
- **PostgreSQL** >= 15
- **npm** 或 **pnpm**

### 1. 克隆项目

```bash
git clone https://github.com/xbiii3s/ASI.git
cd ASI
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境变量

创建 `.env.local` 文件：

```env
# 数据库连接
DATABASE_URL="postgresql://用户名@localhost:5432/ai_academy"

# NextAuth 配置
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"

# 可选：OAuth 登录
# GITHUB_CLIENT_ID=""
# GITHUB_CLIENT_SECRET=""
# GOOGLE_CLIENT_ID=""
# GOOGLE_CLIENT_SECRET=""
```

### 4. 初始化数据库

```bash
# 创建数据库
createdb ai_academy

# 同步数据库表结构
npx prisma db push

# 填充种子数据
npx tsx prisma/seed.ts
```

### 5. 启动开发服务器

```bash
npm run dev
```

打开浏览器访问 http://localhost:3000

### 测试账号

| 角色 | 邮箱 | 密码 |
|------|------|------|
| 管理员 | admin@aiacademy.com | password123 |
| 作者 | zhangwei@aiacademy.com | password123 |
| 作者 | lina@aiacademy.com | password123 |
| 作者 | wangming@aiacademy.com | password123 |
| 用户 | user1@aiacademy.com | password123 |
| 用户 | user2@aiacademy.com | password123 |

## 功能特性

### 已实现

- [x] 用户注册 / 登录（密码 + OAuth）
- [x] 文章发布与浏览（Markdown 渲染、目录导航、代码高亮）
- [x] AI 快讯时间线（情感标签、无限滚动）
- [x] 视频播放（YouTube / Bilibili 嵌入）
- [x] AI 项目库（融资阶段筛选、项目详情）
- [x] 社区讨论（话题分类、帖子、嵌套评论）
- [x] 在线课程（章节管理）
- [x] 资源库（工具 / 论文 / 数据集 / 教程）
- [x] 专栏系统（认证作者）
- [x] 全站搜索
- [x] 点赞 / 收藏 / 关注
- [x] 深色 / 浅色主题切换
- [x] 响应式布局（移动端适配）
- [x] 管理后台（用户管理、内容审核）
- [x] SEO 优化（robots.txt, sitemap.xml）

### 待开发

- [ ] 用户个人中心
- [ ] 消息通知系统
- [ ] 文章评论的富文本编辑器
- [ ] 课程视频播放进度追踪
- [ ] 积分与 VIP 会员系统
- [ ] 内容推荐算法
- [ ] 国际化 (i18n)
- [ ] 部署至 Vercel / Docker

## 开发指南

### 常用命令

```bash
# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start

# 数据库相关
npx prisma db push        # 同步数据库结构
npx prisma studio          # 打开数据库可视化工具
npx tsx prisma/seed.ts     # 填充种子数据

# 代码检查
npm run lint
```

### 添加 UI 组件

项目使用 shadcn/ui，添加新组件：

```bash
npx shadcn@latest add [组件名]
```

## 许可证

MIT License
