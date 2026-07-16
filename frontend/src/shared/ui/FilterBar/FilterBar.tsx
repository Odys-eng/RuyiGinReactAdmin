import { ReloadOutlined, SearchOutlined } from '@ant-design/icons'
import { Button, Form } from 'antd'
import type { FilterBarProps } from './FilterBar.types'
import styles from './FilterBar.module.css'
export function FilterBar<T extends object>({ actions, children, form, loading, onFinish, onReset }: FilterBarProps<T>) { const reset=()=>{form.resetFields();onReset?.()}; return <Form form={form} layout="inline" onFinish={onFinish} className={styles.bar}><div className={styles.fields}>{children}</div><div className={styles.actions}><Button htmlType="submit" type="primary" icon={<SearchOutlined />} loading={loading}>查询</Button><Button icon={<ReloadOutlined />} onClick={reset}>重置</Button>{actions}</div></Form> }
