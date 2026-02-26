# Simple Chat Demo

一个基于 Next.js 和 DeepSeek API 的简单聊天应用。

## 功能特点

- ✨ 简洁的聊天界面
- 🚀 使用 Next.js 14 App Router
- 💬 基于 DeepSeek API（兼容 OpenAI SDK）
- 🎨 使用 Tailwind CSS 样式
- ☁️ 支持部署到 Vercel

## 本地开发

1. 安装依赖：

```bash
npm install
```

2. 配置环境变量：

创建 `.env.local` 文件并添加你的 API Key：

```
OPENAI_API_KEY=your-deepseek-api-key
```

获取 DeepSeek API Key：https://platform.deepseek.com/api_keys

3. 启动开发服务器：

```bash
npm run dev
```

4. 访问 http://localhost:3000

## 部署到 Vercel

1. 将代码推送到 GitHub

2. 在 Vercel 中导入项目

3. 在 Vercel 项目设置中添加环境变量：
   - `OPENAI_API_KEY`: 你的 DeepSeek API Key

4. 部署完成！

## 项目结构

```
simple-chat-demo/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # API 路由
│   ├── page.tsx                  # 聊天页面
│   └── layout.tsx                # 布局
├── .env.local                    # 环境变量（不提交到 Git）
├── package.json
└── README.md
```

## 技术栈

- **框架**: Next.js 15 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **API**: OpenAI SDK (兼容 DeepSeek)
- **部署**: Vercel

## 注意事项

- `.env.local` 文件包含敏感信息，已添加到 `.gitignore`
- 部署到 Vercel 时需要在项目设置中配置环境变量
- DeepSeek API 使用与 OpenAI 兼容的接口

## License

MIT
