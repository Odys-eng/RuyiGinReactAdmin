import ReactEChartsCore from 'echarts-for-react/esm/core'
import echarts from '../charts/echarts'
import type { TrendPoint } from '../types/dashboard'

function TrendChart({ data }: { data: TrendPoint[] }) {
  const option = {
    animationDuration: 700,
    color: ['#1769aa', '#17a2a4'],
    tooltip: { trigger: 'axis' },
    legend: {
      top: 0,
      right: 0,
      data: ['访问量', '订单数'],
      textStyle: { color: '#5d6b7b' },
    },
    grid: { top: 42, left: 12, right: 16, bottom: 4, containLabel: true },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: data.map((item) => item.date),
      axisLine: { lineStyle: { color: '#d9e2ec' } },
      axisLabel: { color: '#7b8794' },
      axisTick: { show: false },
    },
    yAxis: [
      {
        type: 'value',
        splitNumber: 4,
        axisLabel: { color: '#7b8794' },
        splitLine: { lineStyle: { color: '#edf2f7' } },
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
        areaStyle: { color: 'rgba(23, 105, 170, 0.11)' },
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
      style={{ height: 286 }}
      opts={{ renderer: 'canvas' }}
    />
  )
}

export default TrendChart
