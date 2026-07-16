# RuyiGinReactAdmin

可复制后二次开发的通用后台管理系统模板，默认采用“如意国风科技蓝”主题。目前前端功能完整可运行，后端目录作为未来 Gin 服务的接入位置，开发环境由 MSW 提供 Mock API。

`React 19` · `TypeScript 6` · `Vite 8` · `Ant Design 6` · `TanStack Query` · `ECharts` · `MSW`

## 项目预览

### 经营总览

![如意管理经营总览桌面端](assets/screenshots/dashboard-desktop.png)

Dashboard 使用统一主题 Token 驱动指标卡、趋势图和业务分布图，保留后台工具所需的信息密度，并通过玻璃材质、科技网格和克制动效强化“如意国风科技蓝”的产品识别。

### 用户管理

![如意管理用户管理桌面端](assets/screenshots/users-desktop.png)

用户管理是模板中的完整 CRUD 示例，覆盖筛选、分页、新增、编辑、启停、删除、权限控制、查询缓存和 Mock API，可作为后续业务模块的开发参考。

### 响应式布局

<table>
  <tr>
    <td width="50%" align="center"><strong>Dashboard 窄屏</strong></td>
    <td width="50%" align="center"><strong>用户管理窄屏</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="assets/screenshots/dashboard-narrow.png" alt="Dashboard 窄屏效果" width="390"></td>
    <td align="center"><img src="assets/screenshots/users-narrow.png" alt="用户管理窄屏效果" width="390"></td>
  </tr>
</table>

窄屏下侧栏收缩为 76px，表格保持横向滚动能力，页面仍然只有主内容区滚动，不引入 body 与内容区双重滚动。

## 功能概览

- 固定 64px 顶栏、桌面 224px 侧栏、窄屏 76px 侧栏。
- 页面根容器占满屏幕，只有内容区独立滚动，无 body 双重滚动。
- Dashboard 包含经营指标、趋势图、业务分布、待办和近期动态。
- 用户管理支持关键词、状态、角色筛选和服务端风格分页。
- 用户管理支持新增、编辑、启用、停用和删除完整 CRUD。
- 菜单、路由、面包屑、页面标题、权限和开发 Mock 由模块注册表统一派生。
- 权限覆盖菜单、路由和按钮，当前使用 Mock 管理员，不包含登录和 Token 生命周期。
- 统一处理加载、空态、错误、重试、接口字段错误和响应结构校验。
- 桌面与窄屏 Playwright 验收覆盖布局、滚动、路由、图表 Canvas 和用户表格。

## 技术栈

- React 19、TypeScript 6、Vite 8
- Ant Design 6、Ant Design Icons
- TanStack Query、Zod
- ECharts Core、echarts-for-react Core
- MSW 2
- Vitest、Testing Library、Playwright
- Oxlint、TypeScript AST 依赖边界检查

## 目录结构

```text
RuyiGinReactAdmin/
  frontend/                 # React 管理端
    src/
      app/                  # Provider、配置、路由和模块装配
      layouts/              # 可配置管理系统壳
      modules/              # 垂直业务模块
        dashboard/
        users/
      shared/               # UI、API、权限、主题和通用工具
  backend/                  # Gin 后端预留目录
```

前端依赖方向固定为：

```text
app -> layouts/modules -> shared
```

- `shared` 不得引用 `app`、`layouts` 或具体业务模块。
- `layouts` 不得感知具体业务模块。
- 业务模块默认不得互相依赖。
- 模块外只能通过 `@modules/<name>` 公共入口导入。
- `npm.cmd run boundaries` 会使用 TypeScript AST 自动检查这些规则。

## 快速开始

环境要求：Node.js 24+、npm。

```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

默认访问地址：

- Dashboard：`http://127.0.0.1:5173/dashboard`
- 用户管理：`http://127.0.0.1:5173/users`

开发环境默认启用 MSW。生产构建会静态移除 Mock handlers，不会把开发 Mock 注册到正式入口。

## 业务模块规范

新增模块建议采用垂直目录：

```text
modules/example/
  api/                      # DTO schema 与请求函数
  model/                    # 领域类型、常量和 mapper
  queries/                  # Query Key、query 和 mutation hooks
  components/               # 模块专属组件
  pages/                    # 路由页面编排
  mocks/                    # 开发环境数据与 handlers
  example.module.ts         # 菜单、路由、权限和 Mock 描述
  index.ts                  # 最小公共出口
```

开发步骤：

1. 定义领域类型和 Zod DTO schema，通过 mapper 隔离接口变化。
2. 集中定义 Query Key，mutation 成功后只失效相关查询。
3. 页面只负责查询状态、布局和业务事件编排。
4. 在模块描述中声明菜单、路由、权限及仅开发环境存在的 `mockLoader`。
5. 在 `frontend/src/app/router/module-registry.ts` 显式注册模块。
6. 补充 API、查询、组件或路由测试并执行全部质量门禁。

权限码使用 `<domain>:<action>` 格式，例如：

```text
user:view
user:create
user:update
user:status
user:delete
```

## 共享组件库

`frontend/src/shared/ui` 提供后台系统中稳定、高频的组合组件：

- `PageContainer`、`ContentPanel`、`AsyncState`
- `IconButton`、`StatisticCard`
- `DataTable`、`FilterBar`、`FormDrawer`、`ConfirmAction`
- `NavigationIcon`

直接使用 Ant Design 的 Button、Input、Select 等原子组件。共享层只封装具有统一产品策略的组合模式，不为所有 Ant Design 组件创建同名包装，也不提供参数庞大的万能 CRUD 或 schema 页面引擎。

## API 与数据流

- `shared/api` 负责 Base URL、JSON、超时、取消、结构化 `ApiError` 和 Zod 响应校验。
- `app/providers` 统一装配 Ant Design、TanStack Query 和权限上下文。
- 每个业务模块独立维护 DTO、mapper、Query Key、query/mutation 和 Mock handlers。
- Mock 和未来 Gin API 使用一致的 HTTP 契约，替换后端时页面层无需重写。

## 品牌与主题定制

复制项目后优先修改：

- `frontend/src/app/config/brand.config.ts`：产品名称、说明和品牌信息。
- `frontend/src/shared/theme/presets/azure-ruyi.ts`：品牌、语义、组件、布局和动效 token。
- `frontend/src/app/router/module-registry.ts`：启用的业务模块。
- `frontend/src/app/config/runtime.config.ts`：运行时配置和 Mock 开关。

主题 preset 是唯一设计值来源，会同步派生 Ant Design theme、`--ruyi-*` CSS variables 和 ECharts 配色。不要在业务页面新增品牌色字面量或深层覆盖 `.ant-*` 内部节点。

默认布局契约为 64px 顶栏、224px 桌面侧栏和 76px 窄屏侧栏。调整这些尺寸时，应同步更新主题 token 与双视口验收脚本。

## 质量门禁

在 `frontend` 目录运行：

```powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd test -- --pool=threads --maxWorkers=1
npm.cmd run boundaries:test
npm.cmd run boundaries
npm.cmd run build
npm.cmd run verify:ui
```

`verify:ui` 需要本地开发服务运行在 `http://127.0.0.1:5173`，会使用 Edge 检查 1440x900 和 390x844 两个视口并输出截图到 `frontend/test-results`。

## Git 约定

仓库使用 `main` 作为唯一长期分支。功能开发建议在本地临时分支完成，经测试后快进或合并到 `main`，远程只保留 `main`。
