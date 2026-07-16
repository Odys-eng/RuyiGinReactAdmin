import { request } from '@shared/api'
import { userListSchema, userSchema } from '../model/users.schema'
import type { UserInput, UserListParams, UserStatus } from '../model/users.types'

export function getUsers(params: UserListParams, signal?: AbortSignal) {
  const search = new URLSearchParams({
    keyword: params.keyword,
    page: String(params.page),
    pageSize: String(params.pageSize),
  })
  if (params.role) search.set('role', params.role)
  if (params.status) search.set('status', params.status)
  return request(`/users?${search}`, { schema: userListSchema, signal })
}

export function createUser(input: UserInput) {
  return request('/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
    schema: userSchema,
  })
}

export function updateUser(id: string, input: UserInput) {
  return request(`/users/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
    schema: userSchema,
  })
}

export function updateUserStatus(id: string, status: UserStatus) {
  return request(`/users/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
    schema: userSchema,
  })
}

export function deleteUser(id: string) {
  return request<{ success: boolean }>(`/users/${id}`, { method: 'DELETE' })
}
