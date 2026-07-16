import { describe, expect, it, vi } from 'vitest'
import {
  applyCssVariables,
  azureRuyiTheme,
  createAntdTheme,
  createCssVariables,
  createEchartsTheme,
} from '.'

describe('azureRuyiTheme', () => {
  it('保留已确认的管理布局尺寸', () => {
    expect(azureRuyiTheme.component.layout).toMatchObject({
      headerHeight: 64,
      sidebarWidth: 224,
      sidebarCollapsedWidth: 76,
    })
  })

  it('从同一语义 token 派生 Ant Design、CSS 和 ECharts 主题', () => {
    const antdTheme = createAntdTheme(azureRuyiTheme)
    const cssVariables = createCssVariables(azureRuyiTheme)
    const echartsTheme = createEchartsTheme(azureRuyiTheme)

    expect(antdTheme.token?.colorPrimary).toBe(azureRuyiTheme.semantic.colorBrand)
    expect(cssVariables['--ruyi-color-brand']).toBe(azureRuyiTheme.semantic.colorBrand)
    expect(echartsTheme.color[0]).toBe(azureRuyiTheme.semantic.colorBrand)
  })

  it('可以把完整 CSS variables 应用到指定根节点', () => {
    const setProperty = vi.fn()
    applyCssVariables(azureRuyiTheme, { setProperty })

    expect(setProperty).toHaveBeenCalledWith('--ruyi-layout-header-height', '64px')
    expect(setProperty).toHaveBeenCalledTimes(Object.keys(createCssVariables(azureRuyiTheme)).length)
  })
})
