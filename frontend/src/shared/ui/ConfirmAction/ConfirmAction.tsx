import { Popconfirm } from 'antd'
import type { ConfirmActionProps } from './ConfirmAction.types'
export function ConfirmAction({ cancelText='取消', children, danger, description, disabled, okText='确认', onConfirm, title }:ConfirmActionProps){ return <Popconfirm title={title} description={description} disabled={disabled} okText={okText} cancelText={cancelText} okButtonProps={{ danger }} onConfirm={onConfirm}>{children}</Popconfirm> }
