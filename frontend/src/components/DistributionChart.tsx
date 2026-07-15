import ReactEChartsCore from 'echarts-for-react/esm/core'
import echarts from '../charts/echarts'
import type { DistributionItem } from '../types/dashboard'

function DistributionChart({ data }: { data: DistributionItem[] }) {
  const option = {
    animationDuration: 700,
    color: ['#1769aa', '#17a2a4', '#c79a3b', '#a9b7c6'],
    tooltip: { trigger: 'item', formatter: '{b}<br/>{c}% · {d}%' },
    legend: {
      orient: 'vertical',
      right: 0,
      top: 'middle',
      itemWidth: 10,
      itemHeight: 10,
      itemGap: 16,
      textStyle: { color: '#5d6b7b' },
    },
    series: [
      {
        name: '业务分布',
        type: 'pie',
        radius: ['55%', '76%'],
        center: ['38%', '50%'],
        avoidLabelOverlap: true,
        label: { show: false },
        itemStyle: { borderColor: '#ffffff', borderWidth: 3, borderRadius: 3 },
        data,
      },
    ],
    graphic: [
      { type: 'text', left: '30%', top: '43%', style: { text: '4', fontSize: 26, fontWeight: 700, fill: '#17324d' } },
      { type: 'text', left: '27%', top: '56%', style: { text: '业务板块', fontSize: 12, fill: '#7b8794' } },
    ],
  }

  return (
    <ReactEChartsCore
      echarts={echarts}
      option={option}
      style={{ height: 286 }}
      opts={{ renderer: 'canvas' }}
    />
  )
}

export default DistributionChart
