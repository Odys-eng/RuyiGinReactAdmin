import type { ReactNode } from 'react'
type Common = { className?: string }
export type AsyncStateProps = Common & (
  | { state: 'loading'; label?: string; fallback?: ReactNode }
  | { state: 'empty'; title?: ReactNode; description?: ReactNode; action?: ReactNode }
  | { state: 'error'; title?: ReactNode; description?: ReactNode; onRetry?: () => void }
  | { state: 'ready'; children: ReactNode }
)
