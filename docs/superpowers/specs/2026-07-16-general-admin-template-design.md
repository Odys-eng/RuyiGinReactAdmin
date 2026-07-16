# 通用管理系统模板与组件库架构设计

## 1. 背景与目标

当前项目已经具备固定管理布局、配置驱动菜单、路由懒加载、HTTP 服务层、MSW、图表异步边界、测试和体积预算。下一阶段将其演进为可直接复制的通用管理系统模板，使后续项目能够通过替换品牌配置、API 地址和业务模块快速二次开发。

第一阶段保持 `frontend` 与 `backend` 目录，不立即建立独立 npm workspace。共享边界在当前应用内通过目录、公共出口和依赖规则验证；出现第二个真实项目后，再评估抽取 `tokens`、`ui` 和 `admin-shell` 包。

本阶段包含完整用户管理 CRUD 示例，用真实业务验证表格、筛选、分页、表单抽屉、确认操作、异步状态与 Mock 契约。权限只实现可执行契约和 Mock 当前用户，不实现登录、令牌刷新或真实鉴权。主题支持配置级换肤，不实现运行时多主题切换。

## 2. 非目标

- 不发布公共 npm 组件包。
- 不引入微前端、动态插件安装、服务端远程菜单或低代码页面引擎。
- 不机械包装全部 Ant Design 组件。
- 不设计参数庞大的万能 `CrudPage`。
- 不实现登录页、Token 生命周期或真实后端鉴权。
- 不在本阶段引入完整 Storybook、Changesets 或发布流水线。
- 不改变固定顶栏、固定侧栏和内容区独立滚动的既有布局。

## 3. 总体架构

采用垂直业务模块与共享基础层结合的结构：

```text
frontend/src/
  app/
    bootstrap/
    config/
    providers/
    router/
  layouts/
    admin/
  modules/
    dashboard/
    users/
  shared/
    api/
    auth/
    config/
    lib/
    testing/
    theme/
    ui/
    styles/
  pages/
    system/
```

依赖方向固定为：

```text
app -> layouts/modules -> shared
layouts -> shared
modules -> shared
```

`shared` 禁止引用 `modules`、`layouts` 或 `app`。业务模块默认禁止互相直接引用；确需协作时通过共享契约或 `app` 层组合。每个模块只通过自身 `index.ts` 暴露公共契约，禁止跨模块深层导入。

API、DTO、领域模型、查询、Mock、业务组件和页面优先归所属模块。页面只负责视图组合与业务事件编排。每个文件承担一个主要职责，约 200 至 250 行作为拆分评估信号，而非机械限制。组件样式与组件同目录，使用 CSS Modules；全局样式只保留 reset、CSS variables 和应用级基础规则。

## 4. 应用装配与管理壳

`app` 只负责启动和装配：

- `bootstrap` 启动开发环境 Mock 并挂载 React。
- `config` 保存品牌、API、首页路径和功能开关。
- `providers` 组合 Ant Design、TanStack Query、权限和 Router Provider。
- `router` 聚合业务模块并生成 React Router 配置。

管理壳拆分为 `AdminLayout`、`AdminHeader`、`AdminSidebar`、`AdminContent` 和 `UserMenu`。品牌、导航、当前用户、顶栏操作与侧栏底部状态通过配置或 props 注入。管理壳不认识“王管理员”、Mock API 或具体业务模块。

布局默认值由组件 Token 提供：顶栏 `64px`，桌面侧栏 `224px`，窄屏侧栏 `76px`。页面根容器占满视口，body 锁定，只有主内容区允许纵向滚动，不引入页面与内容区双重滚动。

## 5. 模块注册协议

每个业务模块导出显式描述：

```ts
interface AdminModule {
  id: string
  order: number
  routes: RouteObject[]
  navigation?: {
    label: string
    path: string
    icon: IconKey
    group?: string
    permission?: PermissionCode
  }
  mockLoader?: () => Promise<RequestHandler[]>
}
```

`app/router/moduleRegistry.ts` 显式注册模块。注册表统一派生路由、菜单、面包屑、浏览器标题、权限过滤和开发环境 Mock，移除通过模块 ID 判断页面实现的中央分支。

模块协议允许表达嵌套路由、隐藏详情页、菜单分组、排序、权限码和功能开关。第一阶段采用显式注册而不是目录自动扫描，以保持依赖清晰和构建可预测。

Mock 处理器跟随模块放置，通过 `mockLoader` 仅在开发环境动态加载，生产入口不静态导入 Mock 数据。

## 6. 组件库边界

组件分为三层：

1. `shared/theme`：设计 Token 与主题适配。
2. `shared/ui`：无业务语义、跨模块稳定复用的组件。
3. `modules/*/components`：领域组件和业务表达。

第一批共享组件包括：

- `PageContainer`：面包屑、标题、描述、操作区、宽度和间距。
- `ContentPanel`：标题、副标题、操作区和内容容器。
- `AsyncState`：加载、空数据、错误和重试状态。
- `StatisticCard`：无 Dashboard 类型依赖的通用指标展示。
- `IconButton`：统一尺寸、Tooltip 和无障碍名称。
- `PermissionGuard`：按权限码控制内容呈现。
- `DataTable`：统一分页、加载、空态和行标识，不封装业务列。
- `FilterBar`：承载筛选表单与查询、重置操作。
- `FormDrawer`：统一新增、编辑抽屉的提交、取消和错误反馈。
- `ConfirmAction`：统一危险操作的二次确认。

Dashboard 待办、动态、经营趋势图和业务分布图属于 `modules/dashboard`。用户表格列和用户表单字段属于 `modules/users`。只有出现第二个稳定使用方后，业务模式才允许提升到 `shared/ui`。

Ant Design 的 `Button`、`Input`、`Form`、`Space` 等原子组件允许业务直接使用。只封装具有统一产品策略、复杂状态处理或重复交互的组合组件。业务样式禁止通过全局 `.ant-*` 深层选择器修改内部结构，优先使用 Ant Design 组件 Token、`classNames` 和 `styles` API。

每个共享组件使用独立目录并通过 `index.ts` 暴露稳定 API：

```text
DataTable/
  DataTable.tsx
  DataTable.module.css
  DataTable.test.tsx
  DataTable.types.ts
  index.ts
```

## 7. 主题与品牌配置

主题以 TypeScript Token 为单一事实源：

- `primitive`：原始色板、间距、字号和基础圆角。
- `semantic`：背景、表面、文字、边框、品牌与状态色。
- `component`：顶栏和侧栏尺寸、面板阴影、玻璃模糊与层级。
- `motion`：动效时长、缓动和 `prefers-reduced-motion` 策略。

同一 Token 源派生 Ant Design `ThemeConfig`、CSS variables 和 ECharts 主题。默认 preset 为“如意国风科技蓝”。复制项目时通过 `brand.config.ts` 与主题 preset 更换名称、Logo、主色、布局尺寸和图表配色，不进入业务组件逐项修改。

本阶段运行时只启用一个主题，不实现亮暗主题切换和用户偏好持久化。

## 8. 用户管理 CRUD 示例

用户模块目录如下：

```text
modules/users/
  api/
    users.api.ts
    users.dto.ts
  model/
    users.types.ts
    users.mapper.ts
    users.schema.ts
  queries/
    users.keys.ts
    users.queries.ts
  components/
    UserFilterBar/
    UserTable/
    UserFormDrawer/
  pages/
    UserListPage.tsx
  mocks/
    data.ts
    handlers.ts
  users.module.tsx
  index.ts
```

功能范围：

- 展示姓名、账号、部门、角色、状态、创建时间和操作列。
- 支持关键词、状态、角色筛选及重置。
- 支持服务端风格分页和每页数量调整。
- 支持新增、编辑、启用或停用、删除。
- 覆盖字段校验、提交状态、成功反馈、错误反馈和确认操作。
- 覆盖加载、空数据、首次加载失败、后台刷新失败和重试状态。
- 提供列表、新增、详情、更新、状态变更和删除 Mock API。
- 使用 `user:view/create/update/status/delete` 权限码控制菜单与操作。

该模块是业务示例，不抽象为万能配置页面。新 CRUD 模块复制目录结构和开发约定，但自行实现领域字段、表格列与表单。

## 9. 权限契约

权限层提供 `PermissionCode`、Mock 当前用户、权限判断函数和 `PermissionGuard`。模块导航、路由和按钮操作均可声明权限码。

前端权限只用于用户体验和路由可见性，不作为安全边界。接口返回 `403` 时仍通过统一错误模型提示。登录页、会话保持、Token 刷新、退出登录和真实 RBAC 后端不在本阶段实现。

## 10. 数据流

统一数据流：

```text
页面
 -> 模块 query/mutation hooks
 -> 模块 API
 -> shared HTTP client
 -> MSW Mock / 未来 Gin API
 -> DTO 校验与领域模型映射
 -> TanStack Query 缓存
 -> 页面展示
```

`shared/api/client.ts` 处理 API Base URL、JSON、超时、取消、响应解析和错误转换。`shared/api/errors.ts` 定义包含状态码、错误码、用户提示和字段错误的 `ApiError`。

模块 API 只描述接口与 DTO；model 层负责运行时校验、领域模型和表单模型转换；queries 层管理 Query Key、缓存、失效和请求取消。页面不直接调用 `fetch`。

列表筛选和分页参数进入 Query Key。新增、编辑、状态变更和删除成功后精确失效用户列表查询。分页切换保留上一页数据。状态变更采用保守更新，接口成功后刷新，降低模板复杂度。

未来 OpenAPI 生成的 DTO 不允许手工修改；DTO 与页面领域模型之间保留 mapper，避免后端字段直接渗透到 UI。

## 11. 错误处理

- 字段校验错误显示在对应表单项。
- 业务操作错误显示消息提示并保留用户输入。
- 列表首次加载失败显示完整错误状态和重试入口。
- 后台刷新失败保留已有数据并显示非阻断提示。
- 路由模块加载失败由路由级错误页处理。
- 权限过滤提前隐藏无权操作，但接口 `403` 仍统一处理。
- 未识别错误转换为稳定、无敏感信息的通用提示。

## 12. 测试与质量门禁

- `shared/theme`：Token 完整性和 Ant Design/CSS/ECharts 映射一致性。
- `shared/ui`：Vitest + Testing Library，覆盖交互、键盘、禁用、加载、空态和 ARIA。
- `layouts/admin`：MemoryRouter 集成测试，覆盖菜单激活、权限隐藏、窄屏折叠和唯一滚动容器。
- `modules/*`：API 契约、mapper、查询 hooks、组件和页面集成测试。
- 用户 CRUD：覆盖列表、筛选、分页、新增、编辑、状态变更、删除、错误和重试。
- Playwright：在 `1440x900` 与 `390x844` 检查路由、交互、溢出、重叠、菜单和布局。
- 构建门禁：类型检查、lint、测试、生产构建、体积预算和依赖边界检查。

第一阶段增加仅开发环境可访问的 `/dev/components` 组件展示页，集中展示共享组件的尺寸、状态和主题效果。共享组件稳定到约 8 至 12 个并出现第二个项目后，再评估 Storybook。

## 13. 迁移顺序

迁移采用小步提交并始终保持应用可运行：

1. 建立目录、路径别名、依赖规则和主题 Token，不改变页面行为。
2. 将 Dashboard 的 API、模型、Mock、组件和样式垂直归档。
3. 引入 `AdminModule` 注册表，移除路由按 ID 特判。
4. 拆分 `AdminLayout` 与全局 CSS，品牌和用户信息改为配置注入。
5. 提炼首批 `shared/ui` 组件并迁移现有页面。
6. 引入 TanStack Query 和统一 API 错误模型。
7. 实现完整用户 CRUD、权限码和模块 Mock。
8. 增加组件展示页、模板文档、模块创建模板及最终视觉验收。

纯移动与协议变更尽量分开提交，避免一次性目录重排掩盖行为回归。

## 14. 验收标准

- 替换品牌名称、Logo、主色和 API 地址时，不修改业务组件。
- 新增模块只需创建模块目录并在注册表增加一项，不修改路由、侧栏和 Mock 聚合器内部逻辑。
- 删除示例模块后仍可通过构建和测试。
- `shared` 不引用业务模块，业务模块之间无隐式深层依赖。
- 全局 CSS 不包含 Dashboard 或 Users 业务类名。
- 业务页面不出现主题颜色字面量或全局 `.ant-*` 深层覆盖。
- 公共组件拥有独立类型、样式、测试和公共出口。
- 用户 CRUD 的加载、空态、错误、权限和成功流程可通过 Mock 真实操作。
- 桌面与窄屏保持固定顶栏、固定侧栏、内容区独立滚动且无横向溢出。
- README 说明复制后需要修改的配置、模块开发规范、验证命令和未来抽包边界。

## 15. 后续演进门槛

出现第二个真实项目并验证公共 API 后，再评估 npm workspaces，并优先抽取 `tokens`、`ui` 和 `admin-shell`。出现三个以上稳定复制项目后，再评估 `create-ruyi-admin` CLI、Changesets、Storybook 和自动迁移工具。
