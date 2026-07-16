import type { ButtonProps } from 'antd'
import type { ReactNode } from 'react'
export interface IconButtonProps extends Omit<ButtonProps, 'children' | 'icon' | 'aria-label'> { icon: ReactNode; label: string; tooltip?: ReactNode | false }
