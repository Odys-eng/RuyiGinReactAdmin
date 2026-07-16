import ReactEChartsCore from 'echarts-for-react/esm/core'
import { azureRuyiTheme, createEchartsTheme } from '@shared/theme'
import echarts from '../../../charts/echarts'
import type { DistributionItem } from '../model/dashboard.types'

const chartTheme = createEchartsTheme(azureRuyiTheme)

function DistributionChart({ data }: { data: DistributionItem[] }) {
  const option = {
    animationDuration: 700,
    tooltip: { trigger: 'item', formatter: '{b}<br/>{c}% · {d}%' },
    legend: {
      orient: 'vertical',
      right: 0,
      top: 'middle',
      itemWidth: 10,
      itemHeight: 10,
      itemGap: 16,
      textStyle: { color: azureRuyiTheme.component.chart.legendText },
    },
    series: [
      {
        name: '业务分布',
        type: 'pie',
        radius: ['55%', '76%'],
        center: ['38%', '50%'],
        avoidLabelOverlap: true,
        label: { show: false },
        itemStyle: { borderColor: azureRuyiTheme.primitive.color.white, borderWidth: 3, borderRadius: 3 },
        data,
      },
    ],
    graphic: [
      { type: 'text', left: '30%', top: '43%', style: { text: '4', fontSize: 26, fontWeight: 700, fill: azureRuyiTheme.semantic.colorTextPrimary } },
      { type: 'text', left: '27%', top: '56%', style: { text: '业务板块', fontSize: 12, fill: azureRuyiTheme.semantic.colorTextMuted } },
    ],
  }

  return (
    <ReactEChartsCore
      echarts={echarts}
      option={option}
      theme={chartTheme}
      style={{ height: azureRuyiTheme.component.chart.height }}
      opts={{ renderer: 'canvas' }}
    />
  )
}

export default DistributionChart
