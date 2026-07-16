# 创建业务模块

以 `users` 为例建立垂直目录：

```text
modules/users/
  api/          # DTO schema 与请求函数
  model/        # 领域类型和 mapper
  queries/      # Query Key、query 与 mutation hooks
  components/   # 模块专属组件
  pages/        # 路由页面编排
  mocks/        # 开发环境 handlers 与数据仓库
  users.module.ts
  index.ts
```

1. 定义领域类型及 API DTO schema，并通过 mapper 隔离接口变化。
2. 在 `queries` 集中定义 Query Key；mutation 成功后只失效相关列表。
3. 页面只负责查询状态、布局和业务事件编排。
4. 在模块描述中声明菜单、路由、权限和仅开发环境启用的 `mockLoader`。
5. 从模块 `index.ts` 只导出模块描述等必要公共 API。
6. 在 `app/router/module-registry.ts` 显式注册模块。
7. 执行类型、lint、测试、边界和生产构建检查。

权限码使用 `<domain>:<action>`，例如 `user:view`、`user:create`、`user:update`、`user:status`、`user:delete`。
