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
