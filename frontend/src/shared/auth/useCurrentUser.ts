import { useContext } from 'react'
import { PermissionContext } from './permission-context'

export function useCurrentUser() {
  const user = useContext(PermissionContext)
  if (!user) throw new Error('PermissionProvider is required')
  return user
}
