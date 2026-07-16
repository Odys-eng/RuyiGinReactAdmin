# 品牌与主题定制

复制项目后优先修改以下位置：

- `frontend/src/app/config/brand.config.ts`：产品名、说明、Logo 文案和主题色元数据。
- `frontend/src/shared/theme/presets/azure-ruyi.ts`：品牌、语义、组件、布局与动效 token。
- `frontend/src/app/router/module-registry.ts`：启用的业务模块。
- `frontend/src/app/config/runtime.config.ts`：API 与 Mock 开关。

主题 preset 是唯一颜色与尺寸来源，同步派生：

- Ant Design `ConfigProvider` theme。
- `--ruyi-*` CSS variables。
- ECharts 色板和文本样式。

不要在业务页面新增品牌色字面量或深层覆盖 `.ant-*` 内部节点。新增语义颜色时先扩充主题类型和 preset，再由派生器输出。固定布局默认保持 64px 顶栏、224px 桌面侧栏和 76px 窄屏侧栏；若产品需要不同布局，应先更新布局契约及双视口验收脚本。
