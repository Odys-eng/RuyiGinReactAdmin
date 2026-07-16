export type PermissionCode = string

export interface CurrentUser {
  id: string
  name: string
  permissions: readonly PermissionCode[]
  roleName: string
}
