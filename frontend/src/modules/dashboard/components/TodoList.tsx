import { Checkbox, Tag } from 'antd'
import { useState } from 'react'
import type { TodoItem } from '../model/dashboard.types'

const priorityMap = {
  high: { label: '紧急', color: 'red' },
  medium: { label: '重要', color: 'gold' },
  low: { label: '普通', color: 'blue' },
}

function TodoList({ items }: { items: TodoItem[] }) {
  const [completed, setCompleted] = useState(() => new Set(items.filter((item) => item.completed).map((item) => item.id)))

  const toggle = (id: string) => {
    setCompleted((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className="todo-list">
      {items.map((item) => (
        <div className={`todo-item${completed.has(item.id) ? ' is-complete' : ''}`} key={item.id}>
          <Checkbox
            checked={completed.has(item.id)}
            onChange={() => toggle(item.id)}
            aria-label={`完成任务：${item.title}`}
          />
          <div className="todo-copy">
            <strong>{item.title}</strong>
            <span>{item.category} · {item.due}</span>
          </div>
          <Tag color={priorityMap[item.priority].color}>{priorityMap[item.priority].label}</Tag>
        </div>
      ))}
    </div>
  )
}

export default TodoList
