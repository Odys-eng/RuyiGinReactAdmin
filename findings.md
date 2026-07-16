# 调研与决策记录

## Requirements
- 根目录使用 `frontend` 存放前端，`backend` 存放后端。
- 首期只实现简单后台管理首页，接口使用 Mock。
- 主题为“如意国风科技蓝”。
- 顶部固定高度、左侧固定宽度、内容区自适应并独立滚动。
- 应用整体宽高等于屏幕宽高。
- 完成后启动服务并用默认浏览器打开。
- 上述布局作为长期默认偏好，冲突时先确认。

## Research Findings
- 仓库当前只有已提交设计文档，无前端脚手架。
- 本机 Node 版本为 24.13.0。
- PowerShell 执行策略会拦截 npm.ps1，应使用 npm.cmd。
- Git 工作区当前无未提交代码变更。

## Technical Decisions
| Decision | Rationale |
|----------|-----------|
| 单个 `/api/dashboard/overview` 聚合接口 | 首屏只需一次状态管理，未来后端可按需拆分 |
| MSW 浏览器 worker | 页面仍通过 fetch 请求服务层，不在组件内硬编码数据 |
| CSS Grid 响应式编排 | 保持卡片和图表稳定尺寸并适配窄屏 |
| 仅主内容容器 overflow:auto | 避免 body 与内容区双重滚动 |

## Issues Encountered
| Issue | Resolution |
|-------|------------|
| 设计文档在当前 PowerShell 输出中中文乱码 | 文件本身已按 UTF-8 提交，后续通过编辑器与构建读取 |

## Resources
- `docs/superpowers/specs/2026-07-15-admin-dashboard-design.md`

## Visual/Browser Findings
- Vite 开发服务器已在 `http://127.0.0.1:5173` 返回 200。
- 本机 Edge 路径为 `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`，Playwright 可使用 `channel: msedge`。
- 桌面 `1440x900`：顶栏 64px、侧栏 224px，主内容区高度 836px 且 `scrollHeight=1115`，两个图表 canvas 有效像素。
- 窄屏 `390x844`：侧栏收窄为 76px，主内容区宽 314px、`scrollHeight=2367`，指标卡单列，无横向溢出。
- 两个视口均无控制台错误，body 处于 hidden，只有主内容区滚动。

## Modern UI Research
- Bing RSS 搜索结果（2026-07-15）显示当前玻璃拟态实践的共同要素是半透明背景、`backdrop-filter` 模糊、细边框和层次景深；参考：
  - https://freefrontend.com/css-glassmorphism/
  - https://superdevresources.com/glassmorphism-ui-inspiration/
  - https://www.nngroup.com/articles/glassmorphism/
- 专家评审一致建议：不要把整页做成暗色霓虹或全透明；玻璃只用于顶栏、侧栏、指标卡和面板，背景负责提供光场和网格层次。
- 动效边界：首屏错峰入场、卡片轻微悬停抬升、状态点呼吸和极慢环境光；窄屏、触屏与 `prefers-reduced-motion` 关闭位移/动画。
- 保留固定顶栏、固定侧栏、内容区独立滚动和现有信息架构，避免视觉改造破坏管理后台的扫描效率。
- 新主题桌面截图确认：面板透明度足够高，图表文字和网格保持清晰；光场集中在欢迎区与面板背景，没有遮挡数据。
- 新主题窄屏截图确认：玻璃与渐变保留，3D hover 位移关闭；76px 侧栏、单列指标与刷新操作无重叠。

## Bundle Optimization Results
- ECharts 6 改为 Core 按需注册，仅包含折线图、饼图、Grid、Tooltip、Legend、Graphic 与 CanvasRenderer。
- 趋势图和业务分布图通过 React.lazy 异步加载，局部错误边界支持失败重试。
- Vite 8 使用 Rolldown `codeSplitting.groups`，形成 React、Ant Design、ECharts 稳定缓存块。
- 优化后业务入口 gzip 10.9 KB，首屏同步 JS gzip 181.5 KB，低于 350 KB 目标。
- ECharts 异步缓存块 gzip 184.7 KB，不在首屏同步依赖链。
- 构建后体积检查会验证 manifest、ECharts 异步边界及 400 KB 单块 gzip 硬预算。
## React Router 与菜单体系验收（2026-07-16）

- 路由入口为 `/dashboard`，并提供 `/data-center`、`/business`、`/users`、`/settings` 与通配 404 页面。
- 菜单与路由元数据共用 `navigationItems`，页面标题、面包屑和菜单激活态由当前路由推导，避免重复配置漂移。
- 桌面视口保持 64px 顶栏、224px 侧栏；390px 窄屏保持 64px 顶栏、76px 侧栏，body 锁定且仅 `.app-main` 滚动。
- 双视口均验证了用户页导航、浏览器回退、404 返回首页和图表非空 Canvas，浏览器控制台无错误。
- 路由引入后首屏同步 JavaScript gzip 为 234.0 KB，仍满足 350 KB 预算。

## 通用管理系统架构初步发现（2026-07-16）

- 当前项目已具备模板雏形：固定管理布局、配置驱动一级菜单、路由级懒加载、HTTP 服务层、MSW、图表异步边界、测试与体积预算。
- `frontend/src/index.css` 同时包含全局基础、布局、通用面板、Dashboard 业务组件、状态页面和响应式规则，复制后改造容易产生跨模块样式影响。
- `MetricCard` 直接依赖 `DashboardMetric`，图标映射也按 Dashboard 指标 id 硬编码，尚不能作为通用数据展示组件复用。
- `navigation.tsx` 将纯路由元数据与 ReactNode 图标实例混合，未来权限、菜单分组、远程菜单和插件注册需要更稳定的配置契约。
- `App.tsx` 直接内嵌 Ant Design token；主题 token、品牌配置和运行时应用配置应形成独立边界。
- `main.tsx` 直接处理 Mock 启动和应用渲染；未来还需容纳查询客户端、认证、权限、国际化与全局错误处理，适合拆为 provider/bootstrap 层。
- 适合优先建设“仓库内可复用基础层 + 约定式业务模块”，待出现第二个真实项目后再决定是否抽成独立 npm 包，避免过早稳定错误 API。

## 专家评审阶段性共识

- 组件库与业务模块专家一致推荐“单仓分层、成熟后抽包”，先建立稳定依赖边界和公共出口，不立刻承担多包版本发布成本。
- 推荐依赖方向为 `app -> layouts/modules -> shared/design-system`，底层禁止反向依赖业务模块，业务模块之间默认不直接引用。
- Dashboard 应按垂直功能归档：API、模型、查询、Mock、组件、页面和测试共同放在模块目录，不再散落到全局 `components/services/types/mocks`。
- 路由、菜单、权限元数据和模块 Mock 应通过 `AppModule` 注册协议聚合，移除按模块 id 特判页面的中央分支。
- Ant Design 不应被无差别二次包装；只提炼具有统一产品策略或重复交互的组合组件。
- 第一批共享组件应聚焦 `PageContainer`、`PageHeader`、`Surface/ContentPanel`、`AsyncState`、`StatisticCard`，DataTable/FormDialog 等应由真实 CRUD 模块驱动后再抽象。
- 主题应以语义 token 为单一事实源，并统一派生 Ant Design、CSS variables 与 ECharts 配色；布局尺寸也进入 token。
- 每个模块和公共组件只通过 `index.ts` 暴露稳定接口，禁止跨边界深层导入；约 200-250 行作为职责复查信号，不作为机械拆文件标准。

## 用户确认

- 第一阶段交付形态选择“可复制模板”：保留 `frontend/backend`，在应用源码内形成可拆边界；暂不建立独立 npm workspace 包。
- 第一阶段包含完整用户管理 CRUD 示例，但不抽象万能 `CrudPage`；共享组件必须由真实重复模式驱动。
- 权限范围为菜单、路由、按钮权限码及 Mock 当前用户过滤；登录页、Token 刷新和真实鉴权不在本阶段。
- 主题采用配置级换肤：复制项目后可通过品牌与语义 token 配置替换名称、Logo、主色、布局尺寸和图表配色；不实现运行时多主题。

## 实施计划结论

- 实施顺序固定为：基线护栏与依赖检查、主题 Token、Dashboard 垂直归档、模块注册、管理壳拆分、共享 UI、TanStack Query/API、用户 CRUD、模板文档、最终验收。
- 目录移动与行为修改分开提交；每个里程碑必须保持类型检查、lint、测试、边界检查和构建可用。
- 新增依赖限定为首期确需的 `@tanstack/react-query` 与 `zod`；不为实施计划引入 monorepo、Storybook、微前端或低代码框架。

## Milestone 1 主题迁移结果

- `azureRuyiTheme` 已成为 Ant Design、CSS variables 与 ECharts theme 的共同来源，保留 `64/224/76` 布局基线。
- 品牌与运行时配置已从启动入口拆出；管理壳品牌文案将在布局拆分时通过配置注入，避免 `layouts -> app` 反向依赖。
- `import.meta.env.DEV` 必须保留在生产可静态分析的入口分支中；跨模块封装会导致 Rolldown 保留 MSW 动态 chunk。
- 双视口自动与人工验收未发现视觉回归，首屏同步 JavaScript gzip 从 234.0 KB 轻微增加到 235.3 KB。

## Milestone 2 Dashboard 归档结果

- Dashboard 现在以垂直模块形式内聚 API、模型、Mock、页面、测试、组件与业务样式；路由只消费模块公共出口。
- Dashboard 业务 CSS 已从全局样式移出并随路由异步加载，gzip 2.45 KB；全局文件不再包含 Dashboard 选择器。
- 在模块注册完成前，全局 Mock 聚合器需要临时使用受限 `@modules/dashboard/mocks` 次级入口；下一里程碑由 `AdminModule.mockLoader` 取代。
- 目录迁移后测试从 11 条增加到 12 条，桌面与窄屏布局、滚动和 Canvas 基线保持不变。

## Milestone 3 模块注册结果

- 路由、菜单、面包屑、权限与开发 Mock 已统一由显式 `AdminModule` 注册表驱动，旧中央导航配置和 Dashboard ID 分支已删除。
- 模块 `mockLoader` 必须仅在 `import.meta.env.DEV` 条件展开；只依赖“生产不调用”不足以让 Rolldown 裁掉 Mock 动态 chunk。
- 动态加载的测试 handlers 不是 `setupServer` 初始 handlers，必须在 `afterEach` 显式恢复，否则 `resetHandlers` 会清空后续测试的默认 Mock。
- PermissionProvider 为菜单和受限路由提供同一权限判断，Mock 当前用户保留后续 `user:*` 操作权限契约。
- 17 条 React 测试和双视口验收通过，生产产物不含 MSW，首屏同步 JavaScript gzip 为 235.9 KB。

## Milestone 4 管理壳拆分结果

- 管理壳现在由五个职责组件组成，品牌、导航、当前用户、顶栏操作和侧栏底部均可注入或通过 Context 提供。
- `AppLayout` 负责路由标题同步和应用配置到布局 props 的适配，避免布局反向引用 app 配置。
- 布局 CSS 与动效已完全迁入同目录 CSS Module；全局样式不再包含 header/sidebar/content 选择器。
- 浏览器结构验收应使用稳定 `data-layout` 属性，不能依赖 CSS Module 生成类名。
- 品牌链接显式使用白色，修复了此前被 Ant Design 链接主色覆盖的视觉问题。
- 19 条 React 测试、双视口验收和 350 KB 预算通过，首屏同步 JavaScript gzip 为 236.3 KB。
