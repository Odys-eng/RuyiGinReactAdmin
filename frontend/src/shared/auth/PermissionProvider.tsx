import type { PropsWithChildren } from 'react'
import type { CurrentUser } from './auth.types'
import { PermissionContext } from './permission-context'

export function PermissionProvider({ children, user }: PropsWithChildren<{ user: CurrentUser }>) {
  return <PermissionContext value={user}>{children}</PermissionContext>
}
