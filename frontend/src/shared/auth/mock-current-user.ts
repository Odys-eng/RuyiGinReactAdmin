import type { CurrentUser } from './auth.types'

export const mockCurrentUser: CurrentUser = {
  id: 'admin-001',
  name: '王管理员',
  roleName: '超级管理员',
  permissions: [
    'dashboard:view',
    'data-center:view',
    'business:view',
    'user:view',
    'user:create',
    'user:update',
    'user:status',
    'user:delete',
    'settings:view',
  ],
}
