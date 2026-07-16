import { Empty, Table } from 'antd'
import type { DataTableProps } from './DataTable.types'
import styles from './DataTable.module.css'
export function DataTable<T extends object>({ emptyText = '暂无数据', pagination, size = 'middle', ...props }: DataTableProps<T>) { return <div className={styles.table}><Table<T> {...props} size={size} pagination={pagination === false ? false : { showSizeChanger: true, showTotal: (total) => `共 ${total} 条`, ...pagination }} locale={{ emptyText: <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={emptyText} /> }} /></div> }
