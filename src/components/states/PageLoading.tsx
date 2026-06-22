import { Spin } from 'antd'

import './states.scss'

interface PageLoadingProps {
  tip?: string
}

export function PageLoading({ tip }: PageLoadingProps) {
  return (
    <div className="page-state page-state--loading">
      <Spin tip={tip} />
    </div>
  )
}
