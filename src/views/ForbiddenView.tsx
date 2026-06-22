import { Result, Button } from 'antd'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import './StateViews.scss'

export default function ForbiddenView() {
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
        status="403"
        subTitle={t('common.forbiddenTip')}
        title={t('common.forbidden')}
      />
    </div>
  )
}
