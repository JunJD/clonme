# Contributing

`clonme` 当前处于从内容站走向数字人系统的早期阶段。贡献应优先服务下面几类目标：

- Agent 窗口与数字人交互体验
- 个人知识、记忆、便签的接入与组织
- 面向 GEO / Agent 的结构化信息输出
- 围绕个体的数据模型、检索与长期记忆能力

## Development

本地开发要求：

- Node.js 20+
- `pnpm`

安装依赖并启动：

```bash
pnpm install
pnpm dev
```

默认地址：

```bash
http://localhost:3000
```

## Before You Commit

- 保持提交聚焦，避免把无关改动混进同一个提交。
- 提交前运行 `pnpm test:lint`。
- 如果你改动了站点定位、元信息或 Notion 数据结构，请同步更新 `readme.md` 与 `site.config.ts`。

## Production

生产构建：

```bash
pnpm build
```
