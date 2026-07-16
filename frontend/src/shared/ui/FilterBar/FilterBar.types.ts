import type { FormInstance } from 'antd'
import type { PropsWithChildren, ReactNode } from 'react'
export interface FilterBarProps<T extends object> extends PropsWithChildren { actions?: ReactNode; form: FormInstance<T>; loading?: boolean; onFinish: (values:T)=>void; onReset?:()=>void }
