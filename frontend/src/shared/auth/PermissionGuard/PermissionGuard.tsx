import type { PropsWithChildren, ReactNode } from 'react'
import type { PermissionCode } from '../auth.types'
import { canAccess } from '../permissions'
import { useCurrentUser } from '../useCurrentUser'

interface PermissionGuardProps extends PropsWithChildren {
  fallback?: ReactNode
  permission?: PermissionCode
}

export function PermissionGuard({ children, fallback = null, permission }: PermissionGuardProps) {
  const user = useCurrentUser()
  return canAccess(user, permission) ? children : fallback
}
