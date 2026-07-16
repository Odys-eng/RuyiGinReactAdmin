import { createContext } from 'react'
import type { CurrentUser } from './auth.types'

export const PermissionContext = createContext<CurrentUser | null>(null)
