import { Result, Button } from 'antd'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import './StateViews.scss'

export default function NotFoundView() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  return (
    <div className="state-view">
      <Result
        extra={
          <Button
            type="primary"
            onClick={() => {
              void navigate('/')
            }}
          >
            {t('common.backHome')}
          </Button>
        }
        status="404"
        title={t('common.notFound')}
      />
    </div>
  )
}
