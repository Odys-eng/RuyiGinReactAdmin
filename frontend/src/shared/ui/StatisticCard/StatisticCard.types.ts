import type { ReactNode } from 'react'
export type StatisticTone = 'neutral' | 'brand' | 'info' | 'success' | 'warning' | 'danger'
export interface StatisticTrend { direction: 'up' | 'down' | 'flat'; label?: ReactNode; value: ReactNode }
export interface StatisticCardProps { className?: string; icon?: ReactNode; label: ReactNode; loading?: boolean; suffix?: ReactNode; tone?: StatisticTone; trend?: StatisticTrend; value: ReactNode }
