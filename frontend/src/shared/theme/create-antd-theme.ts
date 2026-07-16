import type { ThemeConfig } from 'antd'
import type { ThemePreset } from './theme.types'

export function createAntdTheme(preset: ThemePreset): ThemeConfig {
  return {
    token: {
      colorPrimary: preset.semantic.colorBrand,
      colorInfo: preset.semantic.colorInfo,
      colorSuccess: preset.semantic.colorSuccess,
      colorWarning: preset.semantic.colorWarning,
      colorError: preset.semantic.colorError,
      colorBgLayout: preset.semantic.colorBgCanvas,
      colorBgContainer: preset.semantic.colorBgSurface,
      colorText: preset.semantic.colorTextPrimary,
      colorTextSecondary: preset.semantic.colorTextSecondary,
      colorBorder: preset.semantic.colorBorder,
      borderRadius: preset.component.borderRadius,
      fontFamily: preset.primitive.fontFamily,
    },
  }
}
