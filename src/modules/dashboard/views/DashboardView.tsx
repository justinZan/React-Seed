import {
  ApiOutlined,
  BranchesOutlined,
  DatabaseOutlined,
  FormatPainterOutlined
} from '@ant-design/icons'
import { Card, Spin } from 'antd'
import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { EmptyState } from '@/components/states/EmptyState'
import { getDashboardOverview } from '@/services/dashboard'
import type { DashboardFeature, DashboardFeatureKey } from '@/types/dashboard'

import './DashboardView.scss'

const featureIcons: Record<DashboardFeatureKey, ReactNode> = {
  i18n: <ApiOutlined />,
  router: <BranchesOutlined />,
  store: <DatabaseOutlined />,
  theme: <FormatPainterOutlined />
}

export default function DashboardView() {
  const { t } = useTranslation()
  const [features, setFeatures] = useState<DashboardFeature[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    async function loadOverview() {
      try {
        const overview = await getDashboardOverview()

        if (isMounted) {
          setFeatures(overview.features)
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    void loadOverview()

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <section className="dashboard">
      <div className="hero">
        <div>
          <p className="eyebrow">React + Ant Design</p>
          <h1>{t('dashboard.title')}</h1>
          <p>{t('dashboard.subtitle')}</p>
        </div>
      </div>

      <Spin spinning={isLoading}>
        {features.length ? (
          <div className="feature-grid">
            {features.map((feature) => (
              <Card className="feature-card" key={feature.id} variant="outlined">
                <div className="feature-icon">{featureIcons[feature.id]}</div>
                <h2>{t(`dashboard.cards.${feature.id}`)}</h2>
                <p>{t(`dashboard.description.${feature.id}`)}</p>
              </Card>
            ))}
          </div>
        ) : (
          <EmptyState description={t('common.empty')} />
        )}
      </Spin>
    </section>
  )
}
