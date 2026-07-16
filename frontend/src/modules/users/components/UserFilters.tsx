import { SearchOutlined } from '@ant-design/icons'
import { Button, Input, Select } from 'antd'
import { useState } from 'react'
import { roleOptions, statusOptions } from '../model/users.constants'
import type { UserRole, UserStatus } from '../model/users.types'

export interface UserFiltersValue {
  keyword: string
  role?: UserRole
  status?: UserStatus
}

export function UserFilters({ value, onChange }: {
  value: UserFiltersValue
  onChange: (value: UserFiltersValue) => void
}) {
  const [keyword, setKeyword] = useState(value.keyword)

  const search = () => onChange({ ...value, keyword: keyword.trim() })

  return (
    <div className="users-filters">
      <Input
        allowClear
        aria-label="搜索用户"
        onChange={(event) => setKeyword(event.target.value)}
        onClear={() => onChange({ ...value, keyword: '' })}
        onPressEnter={search}
        placeholder="搜索姓名、账号或邮箱"
        prefix={<SearchOutlined />}
        value={keyword}
      />
      <Select
        allowClear
        aria-label="按状态筛选"
        options={statusOptions}
        placeholder="全部状态"
        value={value.status}
        onChange={(status) => onChange({ ...value, status })}
      />
      <Select
        allowClear
        aria-label="按角色筛选"
        options={roleOptions}
        placeholder="全部角色"
        value={value.role}
        onChange={(role) => onChange({ ...value, role })}
      />
      <Button type="primary" icon={<SearchOutlined />} onClick={search}>查询</Button>
      <Button onClick={() => {
        setKeyword('')
        onChange({ keyword: '' })
      }}>重置</Button>
    </div>
  )
}
