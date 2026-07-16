import { describe, expect, it } from 'vitest'
import type { CurrentUser } from './auth.types'
import { canAccess } from './permissions'

const user: CurrentUser = {
  id: 'test-user',
  name: '测试用户',
  roleName: '测试角色',
  permissions: ['dashboard:view'],
}

describe('canAccess', () => {
  it('无权限要求时允许访问', () => {
    expect(canAccess(user)).toBe(true)
  })

  it('按当前用户权限码判断访问', () => {
    expect(canAccess(user, 'dashboard:view')).toBe(true)
    expect(canAccess(user, 'user:view')).toBe(false)
  })
})
