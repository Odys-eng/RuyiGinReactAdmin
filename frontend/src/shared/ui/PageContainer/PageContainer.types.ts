import type { PropsWithChildren, ReactNode } from 'react'

export interface PageContainerProps extends PropsWithChildren {
  actions?: ReactNode
  breadcrumb?: ReactNode
  className?: string
  description?: ReactNode
  title: ReactNode
  width?: 'default' | 'full'
}
