import { PlusOutlined, ReloadOutlined, TeamOutlined } from '@ant-design/icons'
import { Button, message, Result } from 'antd'
import { useState } from 'react'
import { PermissionGuard } from '@shared/auth'
import { getApiErrorMessage } from '@shared/api'
import { UserFilters, type UserFiltersValue } from '../components/UserFilters'
import { UserFormDrawer } from '../components/UserFormDrawer'
import { UserTable } from '../components/UserTable'
import type { UserInput, UserListParams, UserRecord } from '../model/users.types'
import {
  useCreateUserMutation,
  useDeleteUserMutation,
  useUpdateUserMutation,
  useUpdateUserStatusMutation,
  useUsersQuery,
} from '../queries/users.queries'
import '../styles/users.css'

const initialParams: UserListParams = { keyword: '', page: 1, pageSize: 10 }

export default function UsersPage() {
  const [params, setParams] = useState(initialParams)
  const [editor, setEditor] = useState<{ open: boolean; user: UserRecord | null }>({ open: false, user: null })
  const [actionId, setActionId] = useState<string>()
  const query = useUsersQuery(params)
  const createMutation = useCreateUserMutation()
  const updateMutation = useUpdateUserMutation()
  const statusMutation = useUpdateUserStatusMutation()
  const deleteMutation = useDeleteUserMutation()
  const [messageApi, messageContext] = message.useMessage()

  const updateFilters = (filters: UserFiltersValue) => setParams((current) => ({
    ...current,
    ...filters,
    role: filters.role,
    status: filters.status,
    page: 1,
  }))

  const submit = async (input: UserInput) => {
    try {
      if (editor.user) await updateMutation.mutateAsync({ id: editor.user.id, input })
      else await createMutation.mutateAsync(input)
      messageApi.success(editor.user ? '用户信息已更新' : '用户已创建')
      setEditor({ open: false, user: null })
    } catch (error) {
      messageApi.error(getApiErrorMessage(error))
    }
  }

  const toggleStatus = async (user: UserRecord) => {
    setActionId(user.id)
    try {
      await statusMutation.mutateAsync({ id: user.id, status: user.status === 'active' ? 'disabled' : 'active' })
      messageApi.success(user.status === 'active' ? '用户已停用' : '用户已启用')
    } catch (error) {
      messageApi.error(getApiErrorMessage(error))
    } finally {
      setActionId(undefined)
    }
  }

  const remove = async (user: UserRecord) => {
    setActionId(user.id)
    try {
      await deleteMutation.mutateAsync(user.id)
      messageApi.success('用户已删除')
      if ((query.data?.items.length ?? 0) === 1 && params.page > 1) {
        setParams((current) => ({ ...current, page: current.page - 1 }))
      }
    } catch (error) {
      messageApi.error(getApiErrorMessage(error))
    } finally {
      setActionId(undefined)
    }
  }

  if (query.isError && !query.data) {
    return (
      <div className="users-page users-state">
        <Result
          status="error"
          title="用户数据加载失败"
          subTitle={getApiErrorMessage(query.error)}
          extra={<Button type="primary" icon={<ReloadOutlined />} onClick={() => query.refetch()}>重新加载</Button>}
        />
      </div>
    )
  }

  return (
    <div className="users-page">
      {messageContext}
      <header className="users-heading">
        <div>
          <span className="users-eyebrow"><TeamOutlined /> 用户与权限</span>
          <h1>用户管理</h1>
          <p>统一维护系统账号、角色与启停状态</p>
        </div>
        <PermissionGuard permission="user:create">
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setEditor({ open: true, user: null })}>新增用户</Button>
        </PermissionGuard>
      </header>

      <section className="users-panel" aria-label="用户列表">
        <UserFilters value={params} onChange={updateFilters} />
        <UserTable
          users={query.data?.items ?? []}
          total={query.data?.total ?? 0}
          page={params.page}
          pageSize={params.pageSize}
          loading={query.isLoading || query.isFetching}
          actionId={actionId}
          onPageChange={(page, pageSize) => setParams((current) => ({ ...current, page, pageSize }))}
          onEdit={(user) => setEditor({ open: true, user })}
          onToggleStatus={toggleStatus}
          onDelete={remove}
        />
      </section>

      <UserFormDrawer
        open={editor.open}
        user={editor.user}
        submitting={createMutation.isPending || updateMutation.isPending}
        onClose={() => setEditor({ open: false, user: null })}
        onSubmit={submit}
      />
    </div>
  )
}
