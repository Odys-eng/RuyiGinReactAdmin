export type UserStatus = 'active' | 'disabled'
export type UserRole = 'admin' | 'operator' | 'auditor'

export interface UserRecord {
  id: string
  name: string
  username: string
  email: string
  role: UserRole
  status: UserStatus
  createdAt: string
}

export interface UserListParams {
  keyword: string
  page: number
  pageSize: number
  role?: UserRole
  status?: UserStatus
}

export interface UserListResult {
  items: UserRecord[]
  page: number
  pageSize: number
  total: number
}

export interface UserInput {
  name: string
  username: string
  email: string
  role: UserRole
  status: UserStatus
}
