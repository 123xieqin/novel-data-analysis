# 项目上下文

### 版本技术栈

- **Framework**: Next.js 16 (App Router)
- **Core**: React 19
- **Language**: TypeScript 5
- **UI 组件**: shadcn/ui (基于 Radix UI)
- **Styling**: Tailwind CSS 4
- **Charts**: Recharts 2.15
- **Word Cloud**: Canvas API 自实现

## 项目简介

网络小说平台数据分析系统，基于起点中文网仙侠类型10部热门作品的数据，实现收藏数与字数相关性分析、评论情感分析、关键词词云生成，并提供6种可视化图表和完整学术说明。

## 目录结构

```
├── public/                 # 静态资源
├── scripts/                # 构建与启动脚本
├── src/
│   ├── app/
│   │   ├── api/analyze/    # 数据分析 API 端点
│   │   │   └── route.ts    # GET /api/analyze 返回全量分析结果
│   │   ├── globals.css     # 全局样式（深色主题）
│   │   ├── layout.tsx      # 根布局（强制 dark 模式）
│   │   └── page.tsx        # 首页入口
│   ├── components/
│   │   ├── ui/             # Shadcn UI 组件库
│   │   ├── dashboard.tsx   # 主仪表盘组件（含6个Tab页）
│   │   ├── word-cloud-canvas.tsx  # Canvas 词云渲染组件
│   │   └── architecture-diagram.tsx  # SVG 系统架构图
│   ├── lib/
│   │   ├── utils.ts        # 通用工具函数 (cn)
│   │   ├── novel-data.ts   # 10部仙侠小说数据集 + 50条评论
│   │   ├── sentiment-analysis.ts  # 中文情感词典 + 关键词提取
│   │   └── correlation.ts  # Pearson/Spearman 相关性 + OLS 回归
│   └── server.ts           # 自定义服务端入口
├── DESIGN.md               # 设计规范（深色数据分析仪表盘风格）
├── next.config.ts
├── package.json
└── tsconfig.json
```

## 核心模块说明

| 模块 | 文件 | 功能 |
|------|------|------|
| 数据集 | `lib/novel-data.ts` | 10部仙侠小说元数据 + 50条评论 |
| 情感分析 | `lib/sentiment-analysis.ts` | 正/负情感词典、程度词/否定词处理、评分融合 |
| 相关性分析 | `lib/correlation.ts` | Pearson r、Spearman ρ、OLS 线性回归 |
| API 端点 | `app/api/analyze/route.ts` | 聚合分析结果为 JSON |
| 仪表盘 | `components/dashboard.tsx` | 6个Tab：概览/相关性/情感/词云/对比/学术 |
| 词云 | `components/word-cloud-canvas.tsx` | Canvas 螺旋布局 + 碰撞检测 |
| 架构图 | `components/architecture-diagram.tsx` | SVG 四层架构图 |

## 可视化图表清单

1. **散点图** — 收藏数 vs 字数相关性 + OLS 回归拟合线
2. **情感饼图** — 正/负/中性评论占比（环形图）
3. **堆叠柱状图** — 各作品评论情感分布对比
4. **词云** — 评论高频关键词 Canvas 渲染
5. **柱状对比图** — 多作品核心指标对比
6. **雷达图** — Top5 作品五维度对比

## 包管理规范

**仅允许使用 pnpm** 作为包管理器，**严禁使用 npm 或 yarn**。

## 开发规范

### 编码规范

- 默认按 TypeScript `strict` 心智写代码；禁止隐式 `any` 和 `as any`
- 函数参数、返回值、事件对象在使用前应有明确类型
- 清理未使用的变量和导入

### next.config 配置规范

- 配置的路径不要写死绝对路径，必须使用动态拼接

### Hydration 问题防范

1. 严禁在 JSX 渲染逻辑中直接使用 typeof window、Date.now()、Math.random() 等动态数据
2. 禁止使用 head 标签，优先使用 metadata
3. 三方 CSS、字体等资源可在 globals.css 中顶部通过 @import 引入

## UI 设计与组件规范

- 模板默认预装核心组件库 shadcn/ui，位于 src/components/ui/ 目录下
- 本项目采用深色数据分析仪表盘风格（墨色底色 + 琥珀色强调），详见 DESIGN.md
- 图表使用 Recharts 库，配色遵循 DESIGN.md 规范
