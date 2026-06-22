import { Button, Result } from 'antd'
import type { ReactNode } from 'react'

import './states.scss'

interface PageErrorProps {
  action?: ReactNode
  description?: ReactNode
  onRetry?: () => void
  title?: ReactNode
}

export function PageError({ action, description, onRetry, title }: PageErrorProps) {
  const extra =
    action ||
    (onRetry ? (
      <Button type="primary" onClick={onRetry}>
        Retry
      </Button>
    ) : null)

  return (
    <div className="page-state">
      <Result
        extra={extra}
        status="error"
        subTitle={description}
        title={title || 'Something went wrong'}
      />
    </div>
  )
}
