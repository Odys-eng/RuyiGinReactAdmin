import type { CurrentUser, PermissionCode } from './auth.types'

export function canAccess(user: CurrentUser, permission?: PermissionCode) {
  return !permission || user.permissions.includes(permission)
}
