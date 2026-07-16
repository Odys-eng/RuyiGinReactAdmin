export interface ThemePreset {
  readonly name: string
  readonly primitive: {
    readonly color: {
      readonly brand: string
      readonly cyan: string
      readonly gold: string
      readonly red: string
      readonly green: string
      readonly white: string
      readonly navy: string
      readonly gray: string
    }
    readonly fontFamily: string
  }
  readonly semantic: {
    readonly colorBrand: string
    readonly colorInfo: string
    readonly colorSuccess: string
    readonly colorWarning: string
    readonly colorError: string
    readonly colorBgCanvas: string
    readonly colorBgSurface: string
    readonly colorTextPrimary: string
    readonly colorTextSecondary: string
    readonly colorTextMuted: string
    readonly colorBorder: string
    readonly colorBorderSubtle: string
    readonly colorBrandSoft: string
    readonly colorCyanSoft: string
    readonly colorSuccessSoft: string
    readonly colorErrorSoft: string
  }
  readonly component: {
    readonly borderRadius: number
    readonly layout: {
      readonly headerHeight: number
      readonly sidebarWidth: number
      readonly sidebarCollapsedWidth: number
      readonly contentMaxWidth: number
    }
    readonly surface: {
      readonly glassBorder: string
      readonly glassHighlight: string
      readonly shadow: string
      readonly shadowHover: string
    }
    readonly chart: {
      readonly height: number
      readonly palette: readonly string[]
      readonly legendText: string
      readonly axisLine: string
      readonly axisLabel: string
      readonly splitLine: string
      readonly areaFill: string
    }
  }
  readonly motion: {
    readonly durationFast: number
    readonly durationBase: number
    readonly durationSlow: number
    readonly easingStandard: string
  }
}
