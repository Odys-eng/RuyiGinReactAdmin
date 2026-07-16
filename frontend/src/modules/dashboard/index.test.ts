import { describe, expect, it } from 'vitest'
import { dashboardModule } from '.'

describe('dashboard module public api', () => {
  it('通过模块公共出口暴露模块描述', () => {
    expect(dashboardModule.id).toBe('dashboard')
    expect(dashboardModule.routes).toHaveLength(1)
  })
})
