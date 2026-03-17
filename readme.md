# clonme

`clonme` 是一个 AI 时代的博客形态，也是一个面向个体的数字自我操作系统。

它不只是回答“我是谁”，而是让访问者、Agent 与 AI 搜索系统直接和你的数字人沟通。这个数字人持续吸收你本人的知识、记忆、便签、文章、项目和判断痕迹，并通过个人 GEO 作为 sub-agent 为上层 Agent 提供上下文、能力与证据。

我们的目标很直接：让它每天都更像自己，让自己长期留存在世界之中。

## 项目定位

- Agent-first：首页的核心入口不是资料卡，而是 Agent 窗口。
- Self-centric：所有数据库、知识结构和交互流都围绕“这个个体”服务。
- Memory-native：知识、记忆、便签和历史输出会持续沉淀为长期记忆。
- GEO-ready：个人 GEO 不是附属 SEO，而是可被模型理解、调用和验证的能力层。
- Living archive：这不是静态主页，而是持续逼近“本人”的在线化身。

## clonme 想做什么

- 一个 AI-native 的个人博客与主页。
- 一个可对话的数字人入口。
- 一个承载个人知识、记忆、便签与上下文的长期容器。
- 一个可被 Agent 使用的个人 GEO / sub-agent 层。
- 一个让作品、思考、证据和人格持续在线的系统。

## 当前代码基础

当前仓库已经具备内容站与知识发布的基础能力：

- Next.js 16 + App Router
- Notion 内容渲染与页面发布
- Feed、Sitemap、Open Graph 元信息
- 搜索接口与基础站点配置

接下来会围绕以下方向继续演进：

- Agent 窗口与数字人对话体验
- 个人知识 / 记忆 / 便签的持续接入
- 个人 GEO 能力建模与 sub-agent 化
- 围绕“自我”设计的数据结构与服务边界

## 本地开发

要求：

- Node.js 20+
- `pnpm`

启动方式：

```bash
pnpm install
pnpm dev
```

默认访问地址：

```bash
http://localhost:3000
```

## 关键配置

- 在 `site.config.ts` 中配置站点名称、描述、作者和 Notion 根页面。
- 当前 `domain` 使用占位值，正式上线前请替换成真实域名。
- 如果需要 Redis 预览图缓存或统计服务，可按环境变量说明补充配置。

## 关键词

`clonme`, `AI-native blog`, `digital self`, `agent window`, `personal GEO`, `digital human`, `memory system`, `personal knowledge base`
