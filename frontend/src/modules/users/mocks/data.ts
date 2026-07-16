import type { UserRecord } from '../model/users.types'

const names = ['林清和', '周明远', '苏晚晴', '陈知行', '沈嘉言', '许云舟', '陆时安', '顾南乔', '江屿川', '唐若宁', '程望舒', '叶星澜', '温以宁', '谢景行', '宋知微', '韩修远', '白清越', '秦昭然', '乔书言', '孟予安', '夏听澜', '傅怀瑾', '黎初月']
const roles: UserRecord['role'][] = ['admin', 'operator', 'auditor']

export const initialUsers: UserRecord[] = names.map((name, index) => ({
  id: `user-${String(index + 1).padStart(3, '0')}`,
  name,
  username: `user${String(index + 1).padStart(2, '0')}`,
  email: `user${index + 1}@ruyi.example.com`,
  role: roles[index % roles.length]!,
  status: index % 5 === 4 ? 'disabled' : 'active',
  createdAt: `2026-0${(index % 6) + 1}-${String((index % 25) + 1).padStart(2, '0')} 10:30`,
}))
