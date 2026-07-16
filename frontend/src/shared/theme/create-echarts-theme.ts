import type { ThemePreset } from './theme.types'

export function createEchartsTheme(preset: ThemePreset) {
  const chart = preset.component.chart
  return {
    color: [...chart.palette],
    textStyle: { color: preset.semantic.colorTextSecondary },
    categoryAxis: {
      axisLine: { lineStyle: { color: chart.axisLine } },
      axisLabel: { color: chart.axisLabel },
      splitLine: { lineStyle: { color: chart.splitLine } },
    },
    valueAxis: {
      axisLine: { lineStyle: { color: chart.axisLine } },
      axisLabel: { color: chart.axisLabel },
      splitLine: { lineStyle: { color: chart.splitLine } },
    },
    legend: { textStyle: { color: chart.legendText } },
  }
}
