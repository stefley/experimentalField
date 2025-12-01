This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

my-app/
├── app/                        # 路由与页面逻辑 (App Router)
│   ├── (auth)/                 # 路由组 (不会体现在 URL 中)，用于区分登录/注册页
│   │   ├── login/
│   │   └── register/
│   ├── (dashboard)/            # 需要鉴权的路由组
│   │   ├── dashboard/
│   │   │   ├── page.tsx        # 服务端组件 (Server Component)，直接取数据
│   │   │   └── _components/    # 仅该页面使用的组件
│   ├── api/                    # 仅用于 Webhooks 或对外的 REST API (内部交互用 Server Actions)
│   ├── globals.css
│   ├── layout.tsx              # 根布局
│   └── page.tsx                # 首页
├── components/                 # 全局通用组件
│   ├── ui/                     # shadcn/ui 的基础组件 (Button, Input 等)
│   └── main-nav.tsx            # 全局导航栏
├── lib/                        # 工具库与配置
│   ├── db.ts                   # 全局数据库实例 (Prisma Client 单例)
│   ├── utils.ts                # 通用辅助函数
│   └── validations/            # Zod 校验 Schema (前后端共用)
│       └── auth.ts
├── prisma/                     # 数据库定义
│   ├── schema.prisma           # 数据模型定义
│   └── migrations/             # 数据库迁移记录
├── public/                     # 静态资源
├── .env                        # 环境变量 (数据库连接串等)
├── docker-compose.yml          # 本地开发数据库编排
├── middleware.ts               # 路由拦截、登录验证
└── next.config.mjs