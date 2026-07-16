import type { FormInstance } from 'antd'
import type { PropsWithChildren, ReactNode } from 'react'
export interface FormDrawerProps<T extends object> extends PropsWithChildren { cancelText?: string; form: FormInstance<T>; okText?: string; onClose:()=>void; onSubmit:(values:T)=>void|Promise<void>; open:boolean; submitError?:ReactNode; submitting?:boolean; title:ReactNode; width?:number|string }
