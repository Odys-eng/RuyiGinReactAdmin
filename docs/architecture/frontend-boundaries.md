# 前端架构边界

## 依赖方向

```text
app -> layouts
app -> modules
layouts -> shared
modules -> shared
shared -> 第三方库
```

- `shared` 不引用 `app`、`layouts`、`modules` 或 `pages`。
- `layouts` 不感知具体业务模块。
- 模块之间默认不直接依赖；确需复用的稳定能力提升到 `shared`。
- 模块外只能从 `@modules/<name>` 公共入口导入。
- `npm.cmd run boundaries` 使用 TypeScript AST 自动检查上述规则。

## 目录职责

- `app`：把配置、Provider、路由、模块注册和管理壳装配成应用。
- `layouts`：只实现可配置结构与交互插槽。
- `modules`：按业务垂直放置 API、DTO、model、query、组件、页面和 Mock。
- `shared/ui`：无具体业务语义且存在真实消费者的组合组件。
- `shared/api`：HTTP、结构化错误和基础协议。
- `shared/theme`：统一派生 Ant Design、CSS variables 和 ECharts 主题。

## 公共组件原则

直接使用 Ant Design 原子组件。只有需要统一产品策略的页面容器、异步状态、表格、筛选条、抽屉表单和确认操作才进入 `shared/ui`。禁止新增携带大量布尔参数的万能页面或 schema 驱动 CRUD 引擎。

单文件超过约 250 行时应评估拆分；测试、类型和样式与组件邻近存放。
