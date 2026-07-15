# 前端图表与拆包优化设计

## 目标

在不改变 Dashboard 图表效果、管理系统布局和交互行为的前提下，移除完整 ECharts 的首屏同步加载，将图表能力按需注册并异步加载。

性能目标采用实用型预算：首屏主入口 gzip 尽量控制在 350 KB 左右，ECharts 形成独立异步块，生产构建不再出现单个业务入口无边界增长的问题。

## 当前问题

- 当前生产 JavaScript 单包约 1.7 MB，gzip 约 565 KB。
- `echarts-for-react` 默认入口会连带完整 ECharts。
- Dashboard 是首屏页面，两个图表组件当前同步进入入口依赖图。
- 构建只有 Vite 的通用 500 KB 提示，没有项目自己的体积预算。

## 技术方案

### ECharts 按需注册

新增统一图表运行时模块，只注册当前页面需要的能力：

- LineChart
- PieChart
- GridComponent
- TooltipComponent
- LegendComponent
- GraphicComponent
- CanvasRenderer

图表组件改用 `echarts-for-react/lib/core` 并显式传入按需构建的 ECharts 实例。新增图表类型时必须同步扩展统一注册模块，不允许重新引入完整 `echarts` 默认入口。

### 图表异步加载

Dashboard 使用 `React.lazy` 加载趋势图和业务分布图。两个图表共用固定高度的 Suspense 骨架，保持现有 286px 图表空间，避免模块加载过程中页面跳动。

图表异步加载失败时，错误边界只替换图表区域，展示“图表加载失败”和重试入口；指标、待办、近期动态及页面主请求不受影响。

### Vite 拆包

构建输出按职责形成稳定缓存边界：

- React 运行时
- Ant Design 与图标
- ECharts 运行时
- Dashboard 图表组件
- 应用业务入口

拆包规则必须基于依赖职责而不是脆弱的文件序号。避免产生大量极小 chunk，也避免把全部 `node_modules` 重新合成一个 vendor 大包。

## 体积预算

新增构建后检查脚本，读取 `dist/assets` 中的 JavaScript 产物并计算原始大小与 gzip 大小。

首期预算：

- 应用主入口 gzip 目标不超过 350 KB。
- 任一同步 JavaScript chunk gzip 不超过 400 KB。
- ECharts 必须位于独立 chunk，不得重新进入应用主入口。

脚本输出各 chunk 的文件名、原始大小和 gzip 大小。超过硬预算时返回非零退出码；目标预算未达到但硬预算未超出时明确提示，便于后续继续优化。

## 测试与验收

- TypeScript 类型检查通过。
- oxlint 通过。
- 现有成功加载和错误状态测试通过。
- 增加图表 Suspense 骨架和局部错误边界测试。
- 生产构建和体积预算检查通过。
- Playwright 在 1440x900 与 390x844 下通过。
- 两个视口均保留至少两个非空 canvas，无控制台错误、横向溢出或布局跳动。

## 非目标

- 本阶段不引入 React Router 或 TanStack Query。
- 不修改 Dashboard 数据结构、Mock API 或视觉主题。
- 不迁移到 SVG 渲染器，不改变图表表现。
- 不为追求数字删除 Ant Design 或 ECharts 功能。

