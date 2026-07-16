import type { ReactElement, ReactNode } from 'react'
export interface ConfirmActionProps { cancelText?:string; children:ReactElement; danger?:boolean; description?:ReactNode; disabled?:boolean; okText?:string; onConfirm:()=>void|Promise<void>; title:ReactNode }
