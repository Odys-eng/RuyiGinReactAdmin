import { DeleteOutlined, EditOutlined, PauseCircleOutlined, PlayCircleOutlined } from '@ant-design/icons'
import { Button, Space, Tag, type TableColumnsType } from 'antd'
import { PermissionGuard } from '@shared/auth'
import { ConfirmAction, DataTable } from '@shared/ui'
import { roleLabels } from '../model/users.constants'
import type { UserRecord } from '../model/users.types'

export function UserTable({ users, total, page, pageSize, loading, actionId, onPageChange, onEdit, onToggleStatus, onDelete }: {
  users: UserRecord[]
  total: number
  page: number
  pageSize: number
  loading: boolean
  actionId?: string
  onPageChange: (page: number, pageSize: number) => void
  onEdit: (user: UserRecord) => void
  onToggleStatus: (user: UserRecord) => void
  onDelete: (user: UserRecord) => void
}) {
  const columns: TableColumnsType<UserRecord> = [
    { title: '姓名', dataIndex: 'name', width: 120, fixed: 'left' },
    { title: '登录账号', dataIndex: 'username', width: 150 },
    { title: '邮箱', dataIndex: 'email', width: 220 },
    { title: '角色', dataIndex: 'role', width: 120, render: (role) => roleLabels[role as UserRecord['role']] },
    { title: '状态', dataIndex: 'status', width: 100, render: (status) => status === 'active' ? <Tag color="success">启用</Tag> : <Tag>停用</Tag> },
    { title: '创建时间', dataIndex: 'createdAt', width: 170 },
    {
      title: '操作', key: 'actions', width: 235, fixed: 'right',
      render: (_, user) => (
        <Space size={4}>
          <PermissionGuard permission="user:update">
            <Button type="link" size="small" icon={<EditOutlined />} onClick={() => onEdit(user)}>编辑</Button>
          </PermissionGuard>
          <PermissionGuard permission="user:status">
            <ConfirmAction
              title={`确认${user.status === 'active' ? '停用' : '启用'}该用户？`}
              onConfirm={() => onToggleStatus(user)}
            >
              <Button
                type="link"
                size="small"
                loading={actionId === user.id}
                icon={user.status === 'active' ? <PauseCircleOutlined /> : <PlayCircleOutlined />}
              >{user.status === 'active' ? '停用' : '启用'}</Button>
            </ConfirmAction>
          </PermissionGuard>
          <PermissionGuard permission="user:delete">
            <ConfirmAction title="确认删除该用户？" description="删除后不可恢复" danger onConfirm={() => onDelete(user)}>
              <Button danger type="link" size="small" icon={<DeleteOutlined />}>删除</Button>
            </ConfirmAction>
          </PermissionGuard>
        </Space>
      ),
    },
  ]

  return (
    <DataTable
      columns={columns}
      dataSource={users}
      loading={loading}
      rowKey="id"
      scroll={{ x: 1115 }}
      emptyText="暂无符合条件的用户"
      pagination={{
        current: page,
        pageSize,
        total,
        showSizeChanger: true,
        showTotal: (count) => `共 ${count} 条`,
        onChange: onPageChange,
      }}
    />
  )
}
