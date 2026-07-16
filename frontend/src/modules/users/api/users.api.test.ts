import { describe, expect, it } from 'vitest'
import { createUser, deleteUser, getUsers, updateUser, updateUserStatus } from './users.api'

describe('users api', () => {
  it('支持服务端风格分页和筛选', async () => {
    const secondPage = await getUsers({ keyword: '', page: 2, pageSize: 5 })
    expect(secondPage.total).toBe(23)
    expect(secondPage.items).toHaveLength(5)
    expect(secondPage.items[0]?.username).toBe('user06')

    const filtered = await getUsers({ keyword: 'user01', page: 1, pageSize: 10, role: 'admin', status: 'active' })
    expect(filtered.items.map((user) => user.username)).toEqual(['user01'])
  })

  it('完成新增、编辑、启停和删除流程', async () => {
    const created = await createUser({
      name: '测试用户',
      username: 'crud_test_user',
      email: 'crud@example.com',
      role: 'operator',
      status: 'active',
    })
    expect(created.username).toBe('crud_test_user')

    const updated = await updateUser(created.id, { ...created, name: '已编辑用户', role: 'auditor' })
    expect(updated.name).toBe('已编辑用户')
    expect(updated.role).toBe('auditor')

    const disabled = await updateUserStatus(created.id, 'disabled')
    expect(disabled.status).toBe('disabled')

    await expect(deleteUser(created.id)).resolves.toEqual({ success: true })
    const result = await getUsers({ keyword: 'crud_test_user', page: 1, pageSize: 10 })
    expect(result.total).toBe(0)
  })
})
