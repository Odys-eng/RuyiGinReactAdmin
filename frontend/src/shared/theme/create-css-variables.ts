import type { ThemePreset } from './theme.types'

export function createCssVariables(preset: ThemePreset): Record<string, string> {
  return {
    '--ruyi-font-family': preset.primitive.fontFamily,
    '--ruyi-color-brand': preset.semantic.colorBrand,
    '--ruyi-color-info': preset.semantic.colorInfo,
    '--ruyi-color-success': preset.semantic.colorSuccess,
    '--ruyi-color-warning': preset.semantic.colorWarning,
    '--ruyi-color-error': preset.semantic.colorError,
    '--ruyi-color-bg-canvas': preset.semantic.colorBgCanvas,
    '--ruyi-color-bg-surface': preset.semantic.colorBgSurface,
    '--ruyi-color-text-primary': preset.semantic.colorTextPrimary,
    '--ruyi-color-text-secondary': preset.semantic.colorTextSecondary,
    '--ruyi-color-text-muted': preset.semantic.colorTextMuted,
    '--ruyi-color-border': preset.semantic.colorBorder,
    '--ruyi-color-border-subtle': preset.semantic.colorBorderSubtle,
    '--ruyi-color-brand-soft': preset.semantic.colorBrandSoft,
    '--ruyi-color-cyan-soft': preset.semantic.colorCyanSoft,
    '--ruyi-color-success-soft': preset.semantic.colorSuccessSoft,
    '--ruyi-color-error-soft': preset.semantic.colorErrorSoft,
    '--ruyi-border-radius': `${preset.component.borderRadius}px`,
    '--ruyi-layout-header-height': `${preset.component.layout.headerHeight}px`,
    '--ruyi-layout-sidebar-width': `${preset.component.layout.sidebarWidth}px`,
    '--ruyi-layout-sidebar-collapsed-width': `${preset.component.layout.sidebarCollapsedWidth}px`,
    '--ruyi-layout-content-max-width': `${preset.component.layout.contentMaxWidth}px`,
    '--ruyi-surface-glass-border': preset.component.surface.glassBorder,
    '--ruyi-surface-glass-highlight': preset.component.surface.glassHighlight,
    '--ruyi-surface-shadow': preset.component.surface.shadow,
    '--ruyi-surface-shadow-hover': preset.component.surface.shadowHover,
    '--ruyi-motion-duration-fast': `${preset.motion.durationFast}ms`,
    '--ruyi-motion-duration-base': `${preset.motion.durationBase}ms`,
    '--ruyi-motion-duration-slow': `${preset.motion.durationSlow}ms`,
    '--ruyi-motion-easing-standard': preset.motion.easingStandard,
  }
}

export function applyCssVariables(
  preset: ThemePreset,
  root: Pick<CSSStyleDeclaration, 'setProperty'> = document.documentElement.style,
) {
  for (const [name, value] of Object.entries(createCssVariables(preset))) {
    root.setProperty(name, value)
  }
}
