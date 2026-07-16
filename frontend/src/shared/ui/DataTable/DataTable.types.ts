import type { TableProps } from 'antd'
export type DataTableProps<T extends object> = Pick<TableProps<T>, 'columns'|'dataSource'|'loading'|'onChange'|'pagination'|'rowKey'|'rowSelection'|'scroll'|'size'> & { emptyText?: string }
