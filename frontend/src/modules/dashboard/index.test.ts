import { describe, expect, it } from 'vitest'
import { DashboardPage } from '.'

describe('dashboard module public api', () => {
  it('通过模块公共出口暴露 Dashboard 页面', () => {
    expect(DashboardPage).toBeTypeOf('function')
  })
})
