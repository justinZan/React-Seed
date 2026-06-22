import { DASHBOARD_FEATURES } from '@/constants/dashboard'
import type { DashboardOverview } from '@/types/dashboard'

async function waitForMockApi() {
  await Promise.resolve()
}

export async function getDashboardOverview(): Promise<DashboardOverview> {
  await waitForMockApi()

  return {
    features: [...DASHBOARD_FEATURES].sort((current, next) => current.order - next.order),
    updatedAt: new Date().toISOString()
  }
}
