import type { UserRole, UserStatus } from './users.types'

export const roleOptions: Array<{ label: string; value: UserRole }> = [
  { label: '管理员', value: 'admin' },
  { label: '运营人员', value: 'operator' },
  { label: '审计人员', value: 'auditor' },
]

export const statusOptions: Array<{ label: string; value: UserStatus }> = [
  { label: '启用', value: 'active' },
  { label: '停用', value: 'disabled' },
]

export const roleLabels = Object.fromEntries(
  roleOptions.map((item) => [item.value, item.label]),
) as Record<UserRole, string>
