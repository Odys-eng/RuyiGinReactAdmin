# Ruyi Admin Frontend

## 技术栈

React 19、TypeScript 6、Vite 8、Ant Design 6、TanStack Query、Zod、ECharts、MSW、Vitest 与 Playwright。

## 分层

```text
src/
  app/       # Provider、路由和应用装配
  layouts/   # 可配置管理壳
  modules/   # 垂直业务模块
  shared/    # UI、API、权限、主题和通用能力
```

依赖方向为 `app -> layouts/modules -> shared`。业务模块不得互相深层导入，公共能力只通过目录 `index.ts` 暴露。

## 常用命令

```powershell
npm.cmd run dev
npm.cmd run typecheck
npm.cmd run lint
npm.cmd test -- --pool=threads --maxWorkers=1
npm.cmd run boundaries
npm.cmd run build
npm.cmd run verify:ui
```

开发环境启用 MSW；生产构建会静态移除 Mock handlers。新增模块需在 `src/app/router/module-registry.ts` 显式注册。
