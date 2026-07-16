# 实施进度

## Session: 2026-07-15

### Phase 1: 需求与设计确认
- **Status:** complete
- 已完成技术栈、视觉、布局、数据流与验收标准确认。
- 设计文档已提交为 `a76d21c`。

### Phase 2: 工程规划与脚手架
- **Status:** complete
- **Started:** 2026-07-15 17:35
- 已读取仓库状态、设计文档与计划模板。
- 已确认 Node 环境和 npm.cmd 调用方式。
- 已创建 frontend/backend，安装运行、Mock、测试和浏览器验收依赖。
- 已生成 MSW Worker，类型检查与 lint 首轮通过。

### Phase 3: 首页实现
- **Status:** complete
- 实现固定顶栏、固定侧栏和独立滚动内容区。
- 实现如意国风科技蓝主题、指标卡、趋势图、分布图、待办和动态。
- 实现 services、MSW、加载骨架、错误提示与重试。
- 新增根级 AGENTS.md 固化用户布局偏好。

### Phase 4: 测试与视觉验收
- **Status:** complete
- 已添加成功加载和接口失败两条组件测试。
- 组件测试 2/2 通过，生产构建通过。
- Vite 服务已启动在 http://127.0.0.1:5173。
- Playwright Edge 双视口验收通过，桌面和窄屏截图已生成并人工检查。

### Phase 5: 交付
- **Status:** complete
- TypeScript、oxlint、Vitest 2/2、生产构建和 Playwright 双视口验收均通过。
- 默认浏览器已打开 http://127.0.0.1:5173，开发服务器保持运行。

### Phase 6: 现代视觉主题优化
- **Status:** complete
- 已创建本地 `dev` 分支，基于 `3a96af3` 稳定版本继续优化。
- 已完成两位 UI 专家评审；已联网检索玻璃拟态最佳实践参考。
- 动效材质层已新增 `frontend/src/styles/motion-theme.css`，待真实浏览器复验并提交。
- 首次主题验收发现桌面面板存在内部宽度溢出，正在定位具体节点。
- 已定位为指标卡右上光晕伪元素负偏移，已限制光晕在卡片边界内。
- Playwright 桌面/窄屏验收全部通过，截图已人工确认材质、对比度和降级表现。
- TypeScript、oxlint、Vitest 2/2、生产构建全部通过；准备提交本地 dev 分支，不推送。

### Phase 7: ECharts 与前端拆包优化
- **Status:** complete
- 已确认实用型优化目标：主入口 gzip 尽量控制在 350 KB，ECharts 独立异步加载。
- 已选择按需注册 ECharts Core、React.lazy 图表和 Vite 稳定拆包方案。
- 首轮测试发现旧 mock 边界不适用于动态模块，已改为直接 mock 两个图表组件并修正按钮可访问名断言。
- 目视检查发现旧截图等待时间早于懒加载图表动画结束，已调整为等待 canvas 和完整动画周期。
- 业务入口 gzip 10.9 KB，首屏同步 JS gzip 181.5 KB，ECharts 异步块 gzip 184.7 KB。
- TypeScript、oxlint、4 条测试、生产构建、体积预算和双视口验收均通过。
- 首次同步 memory 时临时源相对路径解析失败，未产生目标变更；改用绝对路径重试。
- 同步 amend 哈希的手写补丁行数不一致，memory 未变化；已按实际上下文修正补丁。

### Phase 8: React Router 与菜单体系
- **Status:** in_progress
- 已选择五个菜单均建立真实路由，Dashboard 保持完整，其余模块使用统一页面壳和空状态。
- 已确认配置驱动菜单、浏览器 History、懒加载、404 和路由错误状态设计。
- 首轮类型检查发现 React Router 7 已移除 fallbackElement，已改为路由元素级 React.lazy + Suspense。
- 路由测试进入真实布局后暴露 jsdom 缺少 matchMedia，已在测试环境补充标准模拟。
- 根路径重定向、五项菜单路由、配置驱动高亮与面包屑、页面标题、浏览器回退、404 和路由错误状态均已实现。
- 首页链接测试已改用精确定位，浏览器回退已完整包裹异步 act；3 个测试文件共 8 条测试全部通过且无 act 警告。
- TypeScript、oxlint、生产构建与体积预算全部通过；首屏同步 JavaScript gzip 为 234.0 KB，低于 350 KB 预算。
- Playwright 在 1440x900 和 390x844 下完成布局、滚动、Canvas 像素、菜单跳转、标题、高亮、回退和 404 验收，全部通过且控制台无错误。
- 人工检查桌面与窄屏最终截图，未发现内容重叠、横向溢出或裁切。
- **Status:** complete

## Test Results
| Test | Input | Expected | Actual | Status |
|------|-------|----------|--------|--------|
| 仓库状态 | git status | 仅规划文件待提交 | 待验证 | pending |

## Error Log
| Timestamp | Error | Attempt | Resolution |
|-----------|-------|---------|------------|
| 2026-07-15 17:35 | npm.ps1 被执行策略拦截 | 1 | 改用 npm.cmd |
| 2026-07-15 17:42 | Vite 9 的 index.html 标题与补丁预期不同 | 1 | 确认无部分修改，按实际内容拆分补丁 |
| 2026-07-15 17:50 | TS1294：erasableSyntaxOnly 禁止参数属性 | 1 | 显式声明并赋值 HttpError.status |
| 2026-07-15 17:55 | 构建找不到 describe/it/expect | 1 | 测试文件显式导入 Vitest API |
| 2026-07-15 17:58 | 重试按钮点击后进入加载态导致断言失败 | 1 | 删除与状态转换相反的断言 |
| 2026-07-15 18:02 | Playwright screenshot 要求字符串 path | 1 | 使用 fileURLToPath 与 join 生成截图路径 |
| 2026-07-15 18:05 | 桌面视口唯一控制台错误为 favicon 404 | 1 | 显式引用已有 favicon.svg |

## 5-Question Reboot Check
| Question | Answer |
|----------|--------|
| Where am I? | Phase 2，准备搭建前端脚手架 |
| Where am I going? | 首页实现、测试、视觉验收、浏览器交付 |
| What's the goal? | 完成可运行的如意国风科技蓝后台首页 |
| What have I learned? | 见 findings.md |
| What have I done? | 设计已确认并建立实施计划 |

## Session: 2026-07-16 通用管理系统架构设计

### Phase 9: 专家评审与需求澄清
- **Status:** in_progress
- 已恢复共享记忆、当前分支、提交、规划文件与关键源码上下文。
- 已启动组件库架构、业务模块扩展、工程化与质量保障三类只读专家评审。
- 初步识别 `index.css` 职责过多、导航配置混合 React 节点、部分组件直接依赖 Dashboard 领域类型等复用障碍。
- 按 brainstorming 约束，用户批准设计前不修改实现代码。
- 已收到组件库与业务模块两类专家评审，均建议先做单仓分层模板，并以第二个真实项目作为抽包门槛。
- 用户拒绝浏览器可视化伴随方案，后续全部使用纯文字讨论。
- 三类专家评审已全部完成，组件库、业务模块和工程化结论一致。
- 用户确认第一阶段采用可复制模板，不立即建立 monorepo 组件包。
- 用户确认第一阶段实现完整用户管理 CRUD 示例，用于验证通用组件与模块规范。
- 用户确认权限采用预留契约与 Mock 当前用户，不实现完整认证流程。
- 用户确认主题采用配置级换肤，不在本阶段实现运行时多主题切换。
- 已比较垂直模块、严格 Feature-Sliced、插件式模块三条路径；用户确认采用垂直业务模块与轻量模块注册方案。
- 用户已确认第一节目录结构与单向依赖规则。
- 用户已确认第二节组件分层、Ant Design 封装原则和统一主题 Token 设计。
- 用户已确认第三节 AdminModule 注册协议、权限过滤与完整用户 CRUD 示例范围。
- 用户已确认第四节 TanStack Query 数据流、DTO 映射、模块 Mock 与分层错误处理设计。
- 用户已确认第五节测试门禁、分阶段迁移和模板验收标准。
- 已将完整设计写入 `docs/superpowers/specs/2026-07-16-general-admin-template-design.md`，准备自审与本地提交。
- 设计文档自审通过：无占位符、内部矛盾或未声明的范围扩张；Phase 9 设计阶段完成。

### Phase 10: 详细实施计划
- **Status:** complete
- 当前会话未提供 writing-plans 技能，使用 planning-with-files 作为替代。
- 已将实施拆为基线护栏、主题、Dashboard 归档、模块注册、管理壳、共享 UI、Query/API、用户 CRUD、文档和最终验收十个里程碑。
- 计划明确每阶段文件、测试、验证命令、建议提交点与风险控制，尚未修改实现代码。

### Phase 11: Milestone 0 架构迁移护栏
- **Status:** in_progress
- 开始清理现有 React `act(...)` 测试警告、配置路径别名并建立依赖边界自动检查。
- 本阶段不改变页面功能、布局或视觉。
- 首轮类型检查发现 TypeScript 6 不再接受未抑制的 `baseUrl`；已删除该非必需配置，不使用弃用抑制。
- React 8 条测试均通过且 `act(...)` 警告已消失；发现 Vitest 误收集 Node 边界测试，已限定组件测试目录。
- 已配置五个架构路径别名，使用 TypeScript 6 兼容的无 `baseUrl` 相对 paths。
- 已实现 TypeScript AST 依赖边界检查，2 条 Node fixture 测试与真实源码扫描通过。
- TypeScript、oxlint、8 条 React 测试、生产构建和 234.0 KB 首屏预算通过，准备提交 Milestone 0。
- Milestone 0 已完成，变更仅涉及工程护栏和测试基线，不改变页面行为与视觉。

### Phase 12: Milestone 1 品牌配置与统一主题 Token
- **Status:** in_progress
- 开始建立 `azureRuyiTheme` 单一主题源，统一 Ant Design、CSS variables 与 ECharts 配色。
- 品牌与运行时配置先用于启动元数据；管理壳品牌注入留到布局拆分里程碑，避免 `layouts -> app` 反向依赖。
- 首次构建发现跨模块封装 DEV 判断阻止 MSW 静态裁剪；已恢复 main 中的编译期 DEV 分支，避免生产 Mock chunk。
- 主题契约 3 条测试与完整 11 条 React 测试通过；生产构建未包含 MSW chunk，首屏同步 JS 为 235.3 KB。
- Playwright 桌面与窄屏检查全部通过，人工截图确认颜色、间距、Canvas 和单滚动布局无回归。
- Milestone 1 完成，准备本地提交，不推送。

### Phase 13: Milestone 2 Dashboard 垂直归档
- **Status:** in_progress
- 开始将 Dashboard 的 API、模型、Mock、页面、测试和业务组件收拢到 `modules/dashboard`。
- 本阶段先执行零行为目录迁移，再拆业务样式；通用组件与 HTTP 客户端暂不改变职责。
- Dashboard API、模型、Mock、页面、测试和五个业务组件已垂直归档到 `modules/dashboard`。
- 路由通过模块公共出口加载 Dashboard；全局 Mock 暂通过受限 `@modules/dashboard/mocks` 次级入口聚合。
- Dashboard 样式拆为页面、指标、列表和状态四个文件，全局样式不再包含 Dashboard 业务选择器。
- TypeScript、oxlint、12 条 React 测试、2 条边界测试、生产构建和双视口 Playwright 验收通过。
- Dashboard CSS 形成独立异步块 gzip 2.45 KB；首屏同步 JS 为 235.4 KB，人工截图无视觉回归。
- Milestone 2 完成，准备本地提交，不推送。

### Phase 14: Milestone 3 模块注册与权限契约
- **Status:** in_progress
- 开始用显式 `AdminModule` 注册表替换旧中央菜单配置与 Dashboard ID 特判。
- 权限将由共享 Context 注入 Mock 当前用户，菜单、路由和 `PermissionGuard` 共用同一判断函数。
- 首次完整测试因 setup 导入 `@app/router` 创建 BrowserRouter 而初始化超时；已改为直接导入无该副作用的 module-registry。
- 路由权限测试发现动态 Mock handlers 会被 afterEach 清空；已缓存并在每个测试后恢复默认模块 handlers。
- 首次生产构建因静态模块描述包含 mockLoader 而保留 handlers chunk；已改为仅在 DEV 条件展开该属性。
- `AdminModule`、路由 handle、导航图标键、Mock loader 与权限码契约已建立。
- 菜单、路由、面包屑和开发 Mock 由显式模块注册表派生；旧 router 目录与中央 handlers 已删除。
- Mock 当前用户通过 PermissionProvider 注入，权限不足时菜单隐藏且直接访问显示 403。
- TypeScript、oxlint、17 条 React 测试、2 条边界测试、生产构建和双视口 Playwright 验收通过。
- 生产构建不包含 handlers/MSW chunk，首屏同步 JS 为 235.9 KB；桌面与窄屏截图无视觉回归。
- Milestone 3 完成，准备本地提交，不推送。

### Phase 15: Milestone 4 可配置管理壳
- **Status:** in_progress
- 开始拆分管理壳组件并将品牌、导航、当前用户和服务状态改为配置/Context 注入。
- 路由标题同步迁移到 app/router，布局样式与动效迁入同目录 CSS Module。
- 首次 Playwright 因旧全局类选择器在 CSS Modules 后失效；已改用稳定 `data-layout` 语义标记。
- 管理壳已拆为 AdminLayout、Header、Sidebar、Content 与 UserMenu，品牌、服务状态和插槽由 AppLayout 注入。
- 当前用户来自 PermissionContext，路由标题同步已从布局移入 app/router/AppLayout。
- 全部管理壳结构、响应式与动效已迁入 CSS Module，全局样式无布局选择器。
- 新增 2 条管理壳集成测试；完整 19 条 React 测试、边界检查、生产构建和双视口 Playwright 通过。
- 首屏同步 JS 为 236.3 KB；人工截图确认品牌文字恢复白色且桌面/窄屏无视觉回归。
- Milestone 4 完成，准备本地提交，不推送。

### Phase 16: 通用管理模板交付
- **Status:** complete
- 新增共享 UI、统一 API/Query Provider、Dashboard Query 迁移和用户管理完整 CRUD。
- 用户模块按 api/model/queries/components/pages/mocks 垂直拆分并注册自身路由、权限与 Mock。
- 补充根 README、前端 README、架构边界、模块创建和品牌主题定制文档。
- typecheck、lint、边界检查、生产构建和桌面/窄屏 Playwright 视觉验收通过。
- 用户管理桌面与窄屏均显示真实 Mock 数据，布局无重叠，只有内容区滚动。
