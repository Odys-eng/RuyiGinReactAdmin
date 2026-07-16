import { Form, Input, Select } from 'antd'
import { useEffect } from 'react'
import { FormDrawer } from '@shared/ui'
import { roleOptions, statusOptions } from '../model/users.constants'
import type { UserInput, UserRecord } from '../model/users.types'

export function UserFormDrawer({ open, user, submitting, onClose, onSubmit }: {
  open: boolean
  user: UserRecord | null
  submitting: boolean
  onClose: () => void
  onSubmit: (input: UserInput) => Promise<void>
}) {
  const [form] = Form.useForm<UserInput>()

  useEffect(() => {
    if (!open) return
    form.setFieldsValue(user ?? { status: 'active', role: 'operator' })
  }, [form, open, user])

  return (
    <FormDrawer<UserInput>
      form={form}
      open={open}
      title={user ? '编辑用户' : '新增用户'}
      width={440}
      onClose={onClose}
      onSubmit={onSubmit}
      submitting={submitting}
    >
        <Form.Item label="姓名" name="name" rules={[{ required: true, message: '请输入姓名' }]}>
          <Input maxLength={30} placeholder="请输入姓名" />
        </Form.Item>
        <Form.Item label="登录账号" name="username" rules={[
          { required: true, message: '请输入登录账号' },
          { pattern: /^[a-zA-Z][a-zA-Z0-9_-]{2,19}$/, message: '请输入 3-20 位字母开头的账号' },
        ]}>
          <Input disabled={Boolean(user)} placeholder="例如 zhangsan" />
        </Form.Item>
        <Form.Item label="邮箱" name="email" rules={[
          { required: true, message: '请输入邮箱' },
          { type: 'email', message: '请输入有效邮箱' },
        ]}>
          <Input placeholder="name@example.com" />
        </Form.Item>
        <Form.Item label="角色" name="role" rules={[{ required: true, message: '请选择角色' }]}>
          <Select options={roleOptions} />
        </Form.Item>
        <Form.Item label="状态" name="status" rules={[{ required: true, message: '请选择状态' }]}>
          <Select options={statusOptions} />
        </Form.Item>
    </FormDrawer>
  )
}
