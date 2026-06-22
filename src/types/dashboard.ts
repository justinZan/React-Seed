export type DashboardFeatureKey = 'i18n' | 'theme' | 'router' | 'store'

export interface DashboardFeature {
  id: DashboardFeatureKey
  order: number
}

export interface DashboardOverview {
  features: DashboardFeature[]
  updatedAt: string
}
