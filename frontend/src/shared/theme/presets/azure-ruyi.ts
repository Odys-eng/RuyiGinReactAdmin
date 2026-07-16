import type { ThemePreset } from '../theme.types'

const fontFamily = "Inter, 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif"

export const azureRuyiTheme = {
  name: 'azure-ruyi',
  primitive: {
    color: {
      brand: '#1769aa',
      cyan: '#17a2a4',
      gold: '#c79a3b',
      red: '#b9413e',
      green: '#13876a',
      white: '#ffffff',
      navy: '#17324d',
      gray: '#7b8794',
    },
    fontFamily,
  },
  semantic: {
    colorBrand: '#1769aa',
    colorInfo: '#1769aa',
    colorSuccess: '#13876a',
    colorWarning: '#b7791f',
    colorError: '#b9413e',
    colorBgCanvas: '#eef3f7',
    colorBgSurface: '#ffffff',
    colorTextPrimary: '#17324d',
    colorTextSecondary: '#5d6b7b',
    colorTextMuted: '#7b8794',
    colorBorder: '#dfe7ee',
    colorBorderSubtle: '#edf1f5',
    colorBrandSoft: '#e5f0f8',
    colorCyanSoft: '#e2f4f2',
    colorSuccessSoft: '#e5f2ed',
    colorErrorSoft: '#f8e9e7',
  },
  component: {
    borderRadius: 6,
    layout: {
      headerHeight: 64,
      sidebarWidth: 224,
      sidebarCollapsedWidth: 76,
      contentMaxWidth: 1680,
    },
    surface: {
      glassBorder: 'rgba(154, 206, 239, 0.42)',
      glassHighlight: 'rgba(255, 255, 255, 0.84)',
      shadow: '0 14px 40px rgba(20, 66, 101, 0.1)',
      shadowHover: '0 20px 48px rgba(17, 78, 121, 0.16)',
    },
    chart: {
      height: 286,
      palette: ['#1769aa', '#17a2a4', '#c79a3b', '#a9b7c6'],
      legendText: '#5d6b7b',
      axisLine: '#d9e2ec',
      axisLabel: '#7b8794',
      splitLine: '#edf2f7',
      areaFill: 'rgba(23, 105, 170, 0.11)',
    },
  },
  motion: {
    durationFast: 180,
    durationBase: 240,
    durationSlow: 520,
    easingStandard: 'cubic-bezier(0.2, 0.75, 0.25, 1)',
  },
} as const satisfies ThemePreset
