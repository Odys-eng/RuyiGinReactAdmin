# Ruyi Admin

可复制后二次开发的 React 管理系统模板，默认采用“如意国风科技蓝”主题。

## 目录

- `frontend`：React 19、TypeScript、Vite、Ant Design 管理端。
- `backend`：后端预留目录，前端开发阶段由 MSW 提供 Mock API。
- `docs`：架构约束、模块开发和品牌定制指南。

## 快速开始

```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

默认地址为 `http://127.0.0.1:5173/dashboard`。管理壳固定为 64px 顶栏、桌面 224px 侧栏、窄屏 76px 侧栏，仅内容区独立滚动。

## 质量门禁

```powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd test
npm.cmd run boundaries:test
npm.cmd run boundaries
npm.cmd run build
```

详见 [前端架构边界](docs/architecture/frontend-boundaries.md)、[创建业务模块](docs/guides/create-module.md) 和 [品牌主题定制](docs/guides/customize-brand-theme.md)。
