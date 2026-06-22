import { describe, expect, it } from 'vitest'

import { getDashboardOverview } from '@/services/dashboard'

describe('dashboard service', () => {
  it('returns ordered seed features', async () => {
    const overview = await getDashboardOverview()

    expect(overview.features.map((item) => item.id)).toEqual(['i18n', 'theme', 'router', 'store'])
  })
})
