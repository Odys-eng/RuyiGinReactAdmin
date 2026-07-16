import { delay, http, HttpResponse } from 'msw'
import { initialUsers } from './data'
import type { UserInput, UserRecord, UserRole, UserStatus } from '../model/users.types'

let users = initialUsers.map((user) => ({ ...user }))

function notFound() {
  return HttpResponse.json({ code: 'USER_NOT_FOUND', message: '用户不存在或已被删除' }, { status: 404 })
}

export const usersHandlers = [
  http.get('/api/users', async ({ request }) => {
    await delay(280)
    const search = new URL(request.url).searchParams
    const keyword = (search.get('keyword') ?? '').toLowerCase()
    const role = search.get('role') as UserRole | null
    const status = search.get('status') as UserStatus | null
    const page = Math.max(1, Number(search.get('page')) || 1)
    const pageSize = Math.max(1, Number(search.get('pageSize')) || 10)
    const filtered = users.filter((user) => {
      const matchesKeyword = !keyword || [user.name, user.username, user.email]
        .some((value) => value.toLowerCase().includes(keyword))
      return matchesKeyword && (!role || user.role === role) && (!status || user.status === status)
    })
    const start = (page - 1) * pageSize
    return HttpResponse.json({ items: filtered.slice(start, start + pageSize), page, pageSize, total: filtered.length })
  }),
  http.post('/api/users', async ({ request }) => {
    await delay(220)
    const input = await request.json() as UserInput
    if (users.some((user) => user.username === input.username)) {
      return HttpResponse.json({ code: 'USERNAME_EXISTS', message: '登录账号已存在' }, { status: 409 })
    }
    const user: UserRecord = {
      ...input,
      id: `user-${crypto.randomUUID()}`,
      createdAt: new Date().toLocaleString('zh-CN', { hour12: false }),
    }
    users = [user, ...users]
    return HttpResponse.json(user, { status: 201 })
  }),
  http.put('/api/users/:id', async ({ params, request }) => {
    await delay(220)
    const index = users.findIndex((user) => user.id === params.id)
    if (index < 0) return notFound()
    const input = await request.json() as UserInput
    const updated = { ...users[index]!, ...input }
    users = users.map((user, userIndex) => userIndex === index ? updated : user)
    return HttpResponse.json(updated)
  }),
  http.patch('/api/users/:id/status', async ({ params, request }) => {
    await delay(180)
    const index = users.findIndex((user) => user.id === params.id)
    if (index < 0) return notFound()
    const { status } = await request.json() as { status: UserStatus }
    const updated = { ...users[index]!, status }
    users = users.map((user, userIndex) => userIndex === index ? updated : user)
    return HttpResponse.json(updated)
  }),
  http.delete('/api/users/:id', async ({ params }) => {
    await delay(180)
    const before = users.length
    users = users.filter((user) => user.id !== params.id)
    if (users.length === before) return notFound()
    return HttpResponse.json({ success: true })
  }),
]
