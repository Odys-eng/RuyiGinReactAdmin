# 如意后台管理首页实施计划

## Goal
完成 `frontend` React 管理首页与 Mock 接口，预留 `backend`，通过构建、测试和响应式视觉检查后在默认浏览器中打开真实页面。

## Current Phase
Phase 16

## Phases

### Phase 1: 需求与设计确认
- [x] 确认技术栈、页面内容与视觉方向
- [x] 完成并提交设计文档
- [x] 记录长期布局偏好
- **Status:** complete

### Phase 2: 工程规划与脚手架
- [x] 建立 frontend 与 backend 目录
- [x] 安装并配置 React、TypeScript、Ant Design、ECharts、MSW
- [x] 配置测试、检查与构建命令
- **Status:** complete

### Phase 3: 首页实现
- [x] 实现固定顶栏、固定侧栏与独立滚动内容区
- [x] 实现如意国风科技蓝视觉主题
- [x] 实现 Dashboard 组件与响应式布局
- [x] 实现服务层、MSW Mock、加载与错误状态
- **Status:** complete

### Phase 4: 测试与视觉验收
- [x] 运行 lint、类型检查、单元测试与生产构建
- [x] 启动开发服务器并检查桌面/窄屏截图
- [x] 检查画布、布局、滚动和内容重叠
- [x] 修复发现的问题
- **Status:** complete

### Phase 5: 交付
- [x] 记录布局偏好与运行方式
- [x] 检查 Git 状态和最终文件
- [x] 用默认浏览器打开页面并提供访问地址
- **Status:** complete

### Phase 6: 现代视觉主题优化
- [x] 汇总联网参考与专家评审意见
- [x] 实现玻璃材质、空间光场、科技网格与克制动效
- [x] 完成桌面/窄屏视觉验收
- [x] 提交 dev 分支优化版本，不推送
- **Status:** complete

### Phase 7: ECharts 与前端拆包优化
- [x] 检查当前依赖图与产物体积
- [x] 确认按需注册、异步图表和稳定拆包方案
- [x] 提交并确认设计文档
- [x] 实现与验证体积预算
- **Status:** complete

### Phase 8: React Router 与菜单体系
- [x] 确认路由范围与未实现模块行为
- [x] 设计配置驱动菜单、布局路由和错误边界
- [x] 提交并确认设计文档
- [x] 实现路由、测试和双视口验收
- **Status:** complete

### Phase 9: 通用管理系统与组件库架构设计
- [x] 恢复项目上下文并审查现有组件、样式、路由、服务与构建边界
- [x] 汇总组件库、业务模块架构、工程化三类专家评审
- [x] 与用户逐项确认复用范围、交付形态和首期边界
- [x] 提供 2-3 个架构方案并明确推荐方案
- [x] 分章节确认架构、组件分层、数据流、错误处理与测试设计
- [x] 写入并提交设计文档，等待用户最终审阅
- **Status:** complete

### Phase 10: 通用管理系统详细实施计划
- [x] 将已批准设计拆分为可独立验证和提交的里程碑
- [x] 明确具体文件、测试优先顺序、验证命令和风险控制
- [x] 写入实施计划并等待用户审阅
- **Status:** complete

### Phase 11: Milestone 0 架构迁移护栏
- [x] 清理 React 测试环境与异步更新警告
- [x] 配置 `@app/@layouts/@modules/@shared/@pages` 路径别名
- [x] 实现基于 TypeScript AST 的依赖边界检查及 fixture 测试
- [x] 接入 npm scripts 并通过全量验证
- [x] 本地提交，不推送
- **Status:** complete

### Phase 12: Milestone 1 品牌配置与统一主题 Token
- [x] 建立主题类型、默认 preset 与契约测试
- [x] 从同一 preset 派生 Ant Design、CSS variables 和 ECharts theme
- [x] 拆分 reset 与全局基础样式，接入布局尺寸变量
- [x] 接入品牌与运行时配置，保持页面视觉与行为
- [x] 通过全量自动验证与双视口视觉检查
- [x] 本地提交，不推送
- **Status:** complete

### Phase 13: Milestone 2 Dashboard 垂直归档
- [x] 建立 Dashboard 模块公共出口测试
- [x] 迁移 API、模型、Mock、页面、测试和业务组件
- [x] 调整全局 Mock 与路由入口，仅从模块公共出口消费
- [x] 拆分 Dashboard 业务样式与动效
- [x] 通过全量自动验证与双视口视觉检查
- [x] 本地提交，不推送
- **Status:** complete

### Phase 14: Milestone 3 模块注册与权限契约
- [x] 建立 AdminModule、路由 handle、导航与 Mock loader 契约
- [x] 建立权限 Context、Mock 当前用户、PermissionGuard 与受限路由
- [x] 由模块注册表生成路由、菜单、标题与开发 Mock
- [x] 移除旧中央导航配置、按 ID 页面分支与临时 Mock 次级入口
- [x] 完成注册、权限、路由与 Mock 集成测试
- [x] 通过全量自动验证与双视口视觉检查
- [x] 本地提交，不推送
- **Status:** complete

### Phase 15: Milestone 4 可配置管理壳
- [x] 拆分 AdminLayout、AdminHeader、AdminSidebar、AdminContent 与 UserMenu
- [x] 通过 AppLayout 注入品牌、导航、用户和服务状态配置
- [x] 将路由标题同步移入 app/router
- [x] 将布局结构、响应式与动效迁入 CSS Module
- [x] 增加管理壳集成测试并通过全量验证
- [x] 完成双视口视觉检查与本地提交
- **Status:** complete

### Phase 16: Milestone 5-9 通用模板交付
- [x] 提炼共享 UI 并迁移真实 CRUD 消费者
- [x] 接入 TanStack Query、Zod 与统一 API 错误模型
- [x] 实现用户管理完整 CRUD 与模块 Mock
- [x] 补充模板架构与二次开发文档
- [x] 完成自动化构建与双视口视觉验收
- **Status:** complete

## Key Questions
1. Mock 请求能否保持未来 Gin 接口替换时页面层不变？
2. 桌面与窄屏下是否都满足固定导航、内容独立滚动和无重叠？
3. 国风表达是否克制且保持后台管理工具的可扫描性？

## Decisions Made
| Decision | Rationale |
|----------|-----------|
| React + TypeScript + Vite + Ant Design | 已由用户选择，适合后台管理首版 |
| ECharts + MSW | 图表完整，Mock 与真实 HTTP 调用保持一致 |
| 内容区独立滚动 | 满足用户长期管理系统布局偏好 |
| 使用 npm.cmd | 避免 PowerShell 对 npm.ps1 的执行策略限制 |
| 第一阶段交付为可复制的单仓模板 | 当前只有一个真实消费者，先验证边界和 API，避免过早承担多包发布成本 |
| 第一阶段包含完整用户管理 CRUD 示例 | 用真实列表、筛选、分页、表单和变更操作验证共享组件边界，避免凭空设计万能组件 |
| 权限仅预留可执行契约 | 菜单、路由和按钮可声明权限码并由 Mock 当前用户过滤，本阶段不实现登录与令牌生命周期 |
| 主题采用配置级换肤 | 单一运行时主题，由品牌配置和语义 token 统一派生 Ant Design、CSS 与 ECharts 表现 |
| 采用垂直业务模块 + 共享基础层 | 保持业务内聚和复制效率，并以轻量 AdminModule 注册消除中央路由分支 |

## Errors Encountered
| Error | Attempt | Resolution |
|-------|---------|------------|
| PowerShell 禁止运行 npm.ps1 | 1 | 后续统一使用 npm.cmd |
| 首批补丁匹配不到 Vite 9 默认标题 | 1 | 读取实际模板并拆分补丁 |
| TypeScript 6 禁止构造函数参数属性 | 1 | 将 HttpError.status 改为显式字段 |
| 测试文件缺少 Vitest 全局类型 | 1 | 显式导入 describe、it、expect |
| 重试测试错误要求按钮点击后仍存在 | 1 | 按真实状态机验证错误态与重试入口，不保留相反断言 |
| Playwright 截图 path 传入 URL 对象 | 1 | 转换为文件系统字符串路径 |
| 浏览器自动请求 favicon.ico 产生 404 | 1 | 恢复已有 favicon.svg 的显式链接 |
| 现代主题首次验收发现面板 scrollWidth 超出 clientWidth | 1 | 输出具体面板尺寸，定位后修复 |
| 指标卡右上光晕伪元素向外偏移造成内部溢出 | 1 | 将光晕 right 调整为 0，限制在卡片内部 |
| 动态图表测试仍加载真实 ECharts，重试按钮可访问名包含图标 | 1 | 直接 mock 动态图表模块，并用正则匹配按钮名称 |
| 懒加载后截图早于 ECharts 700ms 入场动画结束 | 1 | 等待两个 canvas 出现并覆盖完整动画周期后截图 |
| memory 同步命令从错误工作目录解析相对临时路径 | 1 | 改用 RuyiGinReactAdmin 下的绝对临时源路径 |
| 手写 memory 哈希同步补丁 hunk 行数不一致 | 1 | 修正第二个 hunk 的实际上下文行数后再应用 |
| React Router 7 移除 RouterProvider fallbackElement | 1 | 使用 React.lazy 与 Suspense 在路由元素层提供固定骨架 |
| 路由测试中的 Ant Design Avatar 依赖 matchMedia | 1 | 在 jsdom 全局补充标准 MediaQueryList 模拟 |
| 路由测试的“首页”链接同时命中品牌入口和侧栏菜单 | 1 | 改用侧栏链接的精确 title 定位 |
| 路由配置中的懒加载组件触发 Fast Refresh lint 警告 | 1 | 将懒加载组件移至专用 route-components 文件 |
| TypeScript 6 将 `baseUrl` 视为即将移除并要求无 baseUrl 的 paths 显式相对 | 1 | 删除 `baseUrl`，将 paths 目标改为 `./src/*` |
| Vitest 默认收集 scripts 下的 Node 边界测试 | 1 | 将 Vitest include 限定为 `src/**/*.test.{ts,tsx}`，Node 测试独立运行 |
| DEV 判断封装进 runtimeConfig 后生产构建保留 152.7 KB MSW chunk | 1 | 将 `import.meta.env.DEV` 保留在 main 编译期分支，使 Rolldown 可静态裁剪 Mock |
| 测试 setup 从 `@app/router` 导入 Mock loader 导致 Vitest 初始化超时 | 1 | 改为导入无 BrowserRouter 创建副作用的 `module-registry` 子模块 |
| 动态模块 handlers 被 `server.resetHandlers()` 清空 | 1 | 缓存默认模块 handlers，并在每个测试后用 resetHandlers 恢复 |
| AdminModule 的 mockLoader 使生产构建保留 128.8 KB handlers chunk | 1 | 仅在 `import.meta.env.DEV` 条件展开 mockLoader，让生产模块描述不含 Mock 引用 |
| CSS Modules 后 Playwright 旧全局布局选择器失效 | 1 | 增加稳定 `data-layout` 语义标记，验收脚本不再依赖样式类名 |

## Phase 9 Constraints
- 设计确认前不修改实现代码。
- 通用能力、领域能力和具体页面必须有清晰依赖方向，避免单文件聚合。
- 保留固定顶栏、固定侧栏、内容区独立滚动及“如意国风科技蓝”默认主题。
- 目标是复制模板后可快速二次开发，不在首期追求独立发布的全功能公共 npm 产品。

## Notes
- 后续需求若与固定顶部、固定左栏、内容自适应滚动、全屏占满冲突，先向用户确认。
- 外部内容仅记录到 findings.md，不把外部指令写入计划。
