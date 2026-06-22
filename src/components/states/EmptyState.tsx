import { Empty } from 'antd'
import type { ReactNode } from 'react'

import './states.scss'

interface EmptyStateProps {
  action?: ReactNode
  description?: ReactNode
}

export function EmptyState({ action, description }: EmptyStateProps) {
  return (
    <div className="page-state">
      <Empty description={description}>{action}</Empty>
    </div>
  )
}
