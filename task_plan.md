# 如意后台管理首页实施计划

## Goal
完成 `frontend` React 管理首页与 Mock 接口，预留 `backend`，通过构建、测试和响应式视觉检查后在默认浏览器中打开真实页面。

## Current Phase
Phase 8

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

## Notes
- 后续需求若与固定顶部、固定左栏、内容自适应滚动、全屏占满冲突，先向用户确认。
- 外部内容仅记录到 findings.md，不把外部指令写入计划。
