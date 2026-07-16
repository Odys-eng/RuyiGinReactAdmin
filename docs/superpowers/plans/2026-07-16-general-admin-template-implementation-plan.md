# 通用管理系统模板实施计划

> 对应设计：`docs/superpowers/specs/2026-07-16-general-admin-template-design.md`

## 目标

在不改变既有固定布局和“如意国风科技蓝”默认视觉的前提下，将当前前端演进为可复制的单仓管理系统模板，并通过完整用户管理 CRUD 验证共享组件、模块注册、查询缓存、权限契约和 Mock API 边界。

## 实施原则

- 全部工作在本地 `dev` 分支完成，不推送。
- 每个里程碑保持 `typecheck`、lint、测试和构建通过。
- 纯目录迁移与行为变更分开提交。
- 先写失败测试或边界检查，再实现对应能力。
- 公共 API 只从目录 `index.ts` 导出，禁止业务深层导入。
- 不借本次迁移实现登录、多主题、微前端、万能 CRUD 或独立 npm 包。
- 现有桌面与窄屏截图作为视觉基线，结构迁移阶段不主动改变视觉。

## Milestone 0：建立基线与迁移护栏

### 任务 0.1：修正测试基线

涉及文件：

- 修改 `frontend/src/test/setup.ts`
- 修改触发 React `act(...)` 警告的现有测试

步骤：

1. 运行现有 8 条测试并记录警告。
2. 设置 React 测试环境标识，修正未等待的异步更新。
3. 保证测试通过且不再输出 `act(...)` 环境警告。

验证：

```powershell
npm.cmd test -- --reporter=verbose --pool=threads --maxWorkers=1
```

### 任务 0.2：配置路径别名

涉及文件：

- 修改 `frontend/tsconfig.app.json`
- 修改 `frontend/vite.config.ts`
- 修改测试中的模块解析配置（若 Vite 配置未自动覆盖）

新增别名：`@app`、`@layouts`、`@modules`、`@shared`、`@pages`。

### 任务 0.3：增加依赖边界检查

涉及文件：

- 新增 `frontend/scripts/check-import-boundaries.mjs`
- 新增 `frontend/scripts/check-import-boundaries.test.mjs`
- 新增 `frontend/scripts/fixtures/boundaries/` 合法与非法依赖样例
- 修改 `frontend/package.json`

脚本使用 TypeScript Compiler API 读取 import/export 声明，检查：

- `shared` 不得引用 `modules/layouts/app/pages`。
- `modules/<a>` 不得深层引用 `modules/<b>`。
- 模块外不得绕过目标模块 `index.ts` 深层导入。
- `layouts` 不得引用具体业务模块。

新增 `npm.cmd run boundaries`，并接入 `build` 前置验证。

里程碑验证：

```powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd test
npm.cmd run boundaries
npm.cmd run build
```

建议提交：`chore: add architecture migration guardrails`

## Milestone 1：建立品牌配置与统一主题 Token

### 任务 1.1：先建立主题契约测试

新增文件：

- `frontend/src/shared/theme/theme.test.ts`
- `frontend/src/shared/theme/theme.types.ts`

测试覆盖：

- 默认 preset 包含完整 primitive、semantic、component 和 motion token。
- 顶栏、桌面侧栏、窄屏侧栏尺寸保持 `64/224/76`。
- Ant Design theme、CSS variables 和 ECharts theme 来自同一 preset。

### 任务 1.2：实现主题与品牌配置

新增文件：

- `frontend/src/app/config/brand.config.ts`
- `frontend/src/app/config/runtime.config.ts`
- `frontend/src/shared/theme/presets/azure-ruyi.ts`
- `frontend/src/shared/theme/create-antd-theme.ts`
- `frontend/src/shared/theme/create-css-variables.ts`
- `frontend/src/shared/theme/create-echarts-theme.ts`
- `frontend/src/shared/theme/index.ts`

修改文件：

- `frontend/src/App.tsx`
- `frontend/src/charts/echarts.ts`
- `frontend/src/index.css`
- `frontend/src/styles/motion-theme.css`

将散落的品牌名称、Ant Token、CSS 变量和图表配色逐步映射到主题源。结构迁移阶段保留现有视觉结果。

### 任务 1.3：拆出全局基础样式

新增文件：

- `frontend/src/shared/styles/reset.css`
- `frontend/src/shared/styles/globals.css`
- `frontend/src/shared/styles/tokens.css` 或由启动层注入生成变量

修改 `frontend/src/main.tsx` 的样式入口。全局样式不得包含 Dashboard 或 Users 业务类名。

建议提交：`refactor: centralize brand and theme tokens`

## Milestone 2：Dashboard 垂直归档

### 任务 2.1：先建立模块公共出口测试

新增：

- `frontend/src/modules/dashboard/index.test.ts`

验证模块外只需要从 `@modules/dashboard` 获得页面或模块描述，不依赖内部路径。

### 任务 2.2：执行零行为目录迁移

目标结构：

```text
modules/dashboard/
  api/dashboard.api.ts
  model/dashboard.types.ts
  components/
  charts/
  pages/DashboardPage.tsx
  mocks/data.ts
  mocks/handlers.ts
  dashboard.module.tsx
  index.ts
```

迁移现有 Dashboard API、类型、Mock、页面、卡片、列表和图表。测试与被测组件邻近。此任务只调整 import 和目录，不改变请求与 UI 行为。

### 任务 2.3：拆分 Dashboard 样式

新增模块级或组件级 CSS Module，移除 `index.css` 与 `motion-theme.css` 中的 Dashboard 业务选择器。玻璃材质等通用表现通过主题变量或共享 Surface variant 提供。

建议提交：`refactor: colocate dashboard module`

## Milestone 3：模块注册与权限契约

### 任务 3.1：先写模块注册集成测试

新增：

- `frontend/src/app/router/module-registry.test.tsx`

覆盖：

- Dashboard 模块注册后生成路由与菜单。
- 无权限模块从菜单隐藏且路由受保护。
- 菜单排序、标题、面包屑和 404 保持正确。
- 删除一个 fixture 模块后聚合逻辑仍可工作。

### 任务 3.2：实现 AdminModule 与注册表

新增：

- `frontend/src/app/router/admin-module.types.ts`
- `frontend/src/app/router/module-registry.ts`
- `frontend/src/app/router/create-app-routes.tsx`
- `frontend/src/app/router/icon-registry.tsx`
- `frontend/src/shared/auth/permission.types.ts`
- `frontend/src/shared/auth/permissions.ts`
- `frontend/src/shared/auth/mock-current-user.ts`
- `frontend/src/shared/auth/PermissionGuard/`

修改：

- `frontend/src/router/*`，逐步迁移后删除旧中央配置
- `frontend/src/modules/dashboard/dashboard.module.tsx`
- 模块占位页对应的模块描述

使用显式 `appModules` 数组聚合，不做目录自动扫描。开发环境 Mock 通过模块 `mockLoader` 动态聚合。

建议提交：`feat: add module registry and permission contracts`

## Milestone 4：拆分管理壳

### 任务 4.1：先写管理壳集成测试

新增：

- `frontend/src/layouts/admin/AdminLayout.test.tsx`

覆盖品牌配置、菜单激活、权限过滤、用户信息、全屏操作、窄屏结构和唯一滚动容器。

### 任务 4.2：拆分布局组件

新增：

- `frontend/src/layouts/admin/AdminLayout.tsx`
- `frontend/src/layouts/admin/AdminHeader.tsx`
- `frontend/src/layouts/admin/AdminSidebar.tsx`
- `frontend/src/layouts/admin/AdminContent.tsx`
- `frontend/src/layouts/admin/UserMenu.tsx`
- `frontend/src/layouts/admin/admin-layout.types.ts`
- 对应 CSS Modules 与 `index.ts`

品牌、当前用户、导航、工具栏操作和侧栏底部状态通过配置或 props 注入。文档标题同步迁入路由层专用 hook。

建议提交：`refactor: split configurable admin shell`

## Milestone 5：提炼首批共享 UI

按组件逐个执行“测试 -> 实现 -> 迁移消费者”，避免一次创建空组件库。

### 任务 5.1：页面与面板组件

新增：

- `frontend/src/shared/ui/PageContainer/`
- `frontend/src/shared/ui/ContentPanel/`
- `frontend/src/shared/ui/AsyncState/`
- `frontend/src/shared/ui/IconButton/`

迁移面包屑、页面头、加载、空态、错误和工具按钮的现有重复实现。

### 任务 5.2：指标与图表容器

新增：

- `frontend/src/shared/ui/StatisticCard/`
- `frontend/src/shared/ui/LazyChart/`

`StatisticCard` 不依赖 Dashboard 类型；Dashboard model adapter 将领域数据转换为 props。

### 任务 5.3：CRUD 组合组件

先为用户模块落地需要编写交互测试，再实现：

- `frontend/src/shared/ui/DataTable/`
- `frontend/src/shared/ui/FilterBar/`
- `frontend/src/shared/ui/FormDrawer/`
- `frontend/src/shared/ui/ConfirmAction/`

保留 Ant Design 原子组件能力，不设计列配置或表单 schema 引擎。

建议拆成两个提交：

- `feat: add shared page presentation components`
- `feat: add shared crud interaction components`

## Milestone 6：引入 TanStack Query 与统一 API 错误

### 任务 6.1：安装依赖

新增运行依赖：

- `@tanstack/react-query`
- `zod`

### 任务 6.2：先写 HTTP 与查询测试

新增：

- `frontend/src/shared/api/client.test.ts`
- `frontend/src/shared/api/errors.test.ts`
- `frontend/src/modules/dashboard/queries/dashboard.queries.test.tsx`
- `frontend/src/shared/testing/render-with-providers.tsx`

覆盖成功解析、结构化错误、取消、无效 DTO、缓存命中、查询失效和后台刷新错误。

### 任务 6.3：实现 Provider 与迁移 Dashboard

新增：

- `frontend/src/app/providers/AppProviders.tsx`
- `frontend/src/app/providers/query-client.ts`
- `frontend/src/shared/api/client.ts`
- `frontend/src/shared/api/errors.ts`
- `frontend/src/modules/dashboard/queries/dashboard.keys.ts`
- `frontend/src/modules/dashboard/queries/dashboard.queries.ts`
- Dashboard DTO schema 与 mapper

移除 Dashboard 页面手写的 `useEffect/useState/requestKey` 请求状态机，页面改为消费 query hook。

建议提交：`feat: add query and api infrastructure`

## Milestone 7：完整用户管理 CRUD

### 任务 7.1：定义契约与 Mock

新增：

- `frontend/src/modules/users/api/users.dto.ts`
- `frontend/src/modules/users/api/users.api.ts`
- `frontend/src/modules/users/model/users.types.ts`
- `frontend/src/modules/users/model/users.schema.ts`
- `frontend/src/modules/users/model/users.mapper.ts`
- `frontend/src/modules/users/mocks/data.ts`
- `frontend/src/modules/users/mocks/handlers.ts`
- 对应 API 与 mapper 测试

Mock 接口：列表、详情、新增、更新、状态变更、删除。列表支持关键词、角色、状态、页码和每页数量。

### 任务 7.2：实现查询与变更 hooks

新增：

- `frontend/src/modules/users/queries/users.keys.ts`
- `frontend/src/modules/users/queries/users.queries.ts`
- 对应 hooks 测试

列表参数进入 Query Key。新增、编辑、状态变更和删除成功后精确失效列表查询。

### 任务 7.3：实现业务组件

新增：

- `frontend/src/modules/users/components/UserFilterBar/`
- `frontend/src/modules/users/components/UserTable/`
- `frontend/src/modules/users/components/UserFormDrawer/`

覆盖筛选、重置、分页、新增、编辑、状态确认、删除确认、字段错误和操作权限。

### 任务 7.4：实现页面与模块注册

新增：

- `frontend/src/modules/users/pages/UserListPage.tsx`
- `frontend/src/modules/users/users.module.tsx`
- `frontend/src/modules/users/index.ts`
- `frontend/src/modules/users/pages/UserListPage.test.tsx`

权限码：`user:view/create/update/status/delete`。

建议拆成两个提交：

- `feat: add users api and query model`
- `feat: add user management crud module`

## Milestone 8：组件展示页与模板文档

### 任务 8.1：开发环境组件展示页

新增：

- `frontend/src/modules/dev-components/`

仅开发环境注册 `/dev/components`，展示共享组件的默认、加载、空态、错误、禁用和窄屏状态。生产构建不注册该路由或通过功能开关排除。

### 任务 8.2：模板与模块开发文档

修改：

- `frontend/README.md`
- 根 `README.md`

新增：

- `docs/architecture/frontend-boundaries.md`
- `docs/guides/create-module.md`
- `docs/guides/customize-brand-theme.md`
- 可复制的模块模板目录或生成脚本

文档明确复制项目后必须修改的品牌、API、模块清单和 Mock 配置。

建议提交：`docs: add admin template development guides`

## Milestone 9：最终验证与交付

### 自动验证

```powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd test
npm.cmd run boundaries
npm.cmd run build
npm.cmd run verify:ui
```

### 浏览器验收

- 桌面 `1440x900`：固定 64px 顶栏、224px 侧栏、主内容独立滚动。
- 窄屏 `390x844`：76px 侧栏、无横向溢出、表格和抽屉可操作。
- Dashboard 图表 Canvas 非空。
- 用户列表筛选、分页、新增、编辑、状态变更和删除均可通过 Mock 完成。
- 权限不足时菜单或操作隐藏，直接访问受限路由得到明确状态。
- 控制台无 error，界面无重叠和裁切。

### 模板复用验收

1. 临时替换品牌配置，确认名称、Logo、主色和图表配色同步变化。
2. 用 fixture 注册一个最小模块，确认无需修改 Router、Sidebar 和 Mock 聚合实现。
3. 删除 fixture 模块，确认构建与测试仍通过。
4. 扫描业务代码，确认不存在主题颜色字面量和全局 `.ant-*` 深层覆盖。
5. 检查 `shared` 无反向业务依赖。

最终提交建议：`feat: complete reusable admin template foundation`

## 风险与控制

| 风险 | 控制措施 |
|------|----------|
| 目录重排掩盖行为变化 | 纯移动与协议修改分开提交，逐阶段运行全量验证 |
| 共享组件过度抽象 | 只实现 Dashboard 或 Users 已验证的 props，不建立 schema 驱动万能组件 |
| 主题迁移造成视觉回归 | 保留双视口截图基线，Token 迁移阶段不改变视觉值 |
| 模块注册协议过重 | 只实现静态显式注册，不做动态插件或自动扫描 |
| TanStack Query 缓存行为难以理解 | 集中 Query Key 工厂，mutation 只精确失效相关列表 |
| Mock 与未来 Gin 漂移 | DTO schema、mapper 和 API 契约测试共同约束 |
| 大量 barrel 造成循环依赖 | 每个边界仅一个窄公共出口，模块内部使用相对导入 |
| 首屏体积增长 | 保留 350 KB 同步 JS 预算，Query 与用户模块按路由拆分 |

## 完成定义

所有里程碑完成、自动验证与双视口浏览器验收通过、工作区干净、变更已提交到本地 `dev` 分支且未推送，才视为本计划完成。
