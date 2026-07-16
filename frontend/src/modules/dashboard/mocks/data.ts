import type { DashboardOverview } from '../model/dashboard.types'

export const dashboardOverview: DashboardOverview = {
  updatedAt: '2026-07-15 17:30',
  metrics: [
    { id: 'visits', label: '今日访问', value: 12846, trend: 12.6, trendLabel: '较昨日', tone: 'blue' },
    { id: 'orders', label: '新增订单', value: 864, trend: 8.2, trendLabel: '较昨日', tone: 'cyan' },
    { id: 'revenue', label: '本月营收', value: 68.4, suffix: '万', trend: 16.8, trendLabel: '较上月', tone: 'green' },
    { id: 'alerts', label: '待处理预警', value: 12, trend: -5.4, trendLabel: '较昨日', tone: 'red' },
  ],
  trend: [
    { date: '07/09', visits: 6200, orders: 420 },
    { date: '07/10', visits: 7600, orders: 510 },
    { date: '07/11', visits: 7100, orders: 488 },
    { date: '07/12', visits: 9300, orders: 640 },
    { date: '07/13', visits: 10200, orders: 720 },
    { date: '07/14', visits: 11400, orders: 786 },
    { date: '07/15', visits: 12846, orders: 864 },
  ],
  distribution: [
    { name: '智能制造', value: 38 },
    { name: '智慧政务', value: 26 },
    { name: '数字文旅', value: 19 },
    { name: '其他业务', value: 17 },
  ],
  todos: [
    { id: 't1', title: '审核二季度运营数据', category: '数据审核', due: '今天 18:00', priority: 'high', completed: false },
    { id: 't2', title: '确认新用户权限方案', category: '权限管理', due: '明天 10:00', priority: 'medium', completed: false },
    { id: 't3', title: '更新业务监控规则', category: '系统配置', due: '07月18日', priority: 'low', completed: false },
  ],
  activities: [
    { id: 'a1', actor: '林清和', action: '提交了', target: '华东区域月度报告', time: '8 分钟前', type: 'create' },
    { id: 'a2', actor: '周明远', action: '通过了', target: '供应商准入申请', time: '26 分钟前', type: 'approve' },
    { id: 'a3', actor: '系统', action: '更新了', target: '每日经营数据', time: '1 小时前', type: 'update' },
    { id: 'a4', actor: '监控中心', action: '触发了', target: '接口延迟预警', time: '2 小时前', type: 'alert' },
  ],
}
