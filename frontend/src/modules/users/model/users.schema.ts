import { z } from 'zod'

export const userRoleSchema = z.enum(['admin', 'operator', 'auditor'])
export const userStatusSchema = z.enum(['active', 'disabled'])

export const userSchema = z.object({
  id: z.string(),
  name: z.string(),
  username: z.string(),
  email: z.string(),
  role: userRoleSchema,
  status: userStatusSchema,
  createdAt: z.string(),
})

export const userListSchema = z.object({
  items: z.array(userSchema),
  page: z.number(),
  pageSize: z.number(),
  total: z.number(),
})
