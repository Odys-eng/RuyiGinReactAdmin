import ReactEChartsCore from 'echarts-for-react/esm/core'
import { azureRuyiTheme, createEchartsTheme } from '@shared/theme'
import echarts from '../../../charts/echarts'
import type { TrendPoint } from '../model/dashboard.types'

const chartTheme = createEchartsTheme(azureRuyiTheme)

function TrendChart({ data }: { data: TrendPoint[] }) {
  const option = {
    animationDuration: 700,
    tooltip: { trigger: 'axis' },
    legend: {
      top: 0,
      right: 0,
      data: ['访问量', '订单数'],
      textStyle: { color: azureRuyiTheme.component.chart.legendText },
    },
    grid: { top: 42, left: 12, right: 16, bottom: 4, containLabel: true },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: data.map((item) => item.date),
      axisLine: { lineStyle: { color: azureRuyiTheme.component.chart.axisLine } },
      axisLabel: { color: azureRuyiTheme.component.chart.axisLabel },
      axisTick: { show: false },
    },
    yAxis: [
      {
        type: 'value',
        splitNumber: 4,
        axisLabel: { color: azureRuyiTheme.component.chart.axisLabel },
        splitLine: { lineStyle: { color: azureRuyiTheme.component.chart.splitLine } },
      },
      {
        type: 'value',
        splitNumber: 4,
        axisLabel: { show: false },
        splitLine: { show: false },
      },
    ],
    series: [
      {
        name: '访问量',
        type: 'line',
        smooth: 0.35,
        symbol: 'circle',
        symbolSize: 7,
        data: data.map((item) => item.visits),
        lineStyle: { width: 3 },
        areaStyle: { color: azureRuyiTheme.component.chart.areaFill },
      },
      {
        name: '订单数',
        type: 'line',
        yAxisIndex: 1,
        smooth: 0.35,
        symbol: 'circle',
        symbolSize: 6,
        data: data.map((item) => item.orders),
        lineStyle: { width: 2 },
      },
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

export default TrendChart
