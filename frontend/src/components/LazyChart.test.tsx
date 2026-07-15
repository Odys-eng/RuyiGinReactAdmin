import { fireEvent, render, screen } from '@testing-library/react'
import { act } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import LazyChart, { type ChartLoader } from './LazyChart'

interface TestChartProps {
  title: string
}

function TestChart({ title }: TestChartProps) {
  return <div>{title}</div>
}

describe('LazyChart', () => {
  afterEach(() => vi.restoreAllMocks())

  it('异步模块加载时保持固定图表骨架', async () => {
    let resolveLoader: ((value: { default: typeof TestChart }) => void) | undefined
    const loader: ChartLoader<TestChartProps> = () => new Promise((resolve) => {
      resolveLoader = resolve
    })

    render(<LazyChart chartProps={{ title: '趋势图已加载' }} label="趋势图" loader={loader} />)

    expect(screen.getByLabelText('趋势图正在加载')).toBeInTheDocument()

    await act(async () => resolveLoader?.({ default: TestChart }))
    expect(await screen.findByText('趋势图已加载')).toBeInTheDocument()
  })

  it('模块失败时可局部重试并恢复', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined)
    const loader = vi.fn<ChartLoader<TestChartProps>>()
      .mockRejectedValueOnce(new Error('chunk unavailable'))
      .mockResolvedValue({ default: TestChart })

    render(<LazyChart chartProps={{ title: '分布图已恢复' }} label="分布图" loader={loader} />)

    expect(await screen.findByText('分布图加载失败')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /重新加载/ }))

    expect(await screen.findByText('分布图已恢复')).toBeInTheDocument()
    expect(loader).toHaveBeenCalledTimes(2)
  })
})
