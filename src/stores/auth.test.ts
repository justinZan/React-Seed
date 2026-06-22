import { beforeEach, describe, expect, it } from 'vitest'

import { STORAGE_KEYS } from '@/constants/app'
import { PERMISSIONS } from '@/constants/permission'
import { useAuthStore } from '@/stores/auth'

describe('auth store', () => {
  beforeEach(() => {
    useAuthStore.getState().logout()
    localStorage.clear()
  })

  it('logs in and persists tokens', async () => {
    const session = await useAuthStore.getState().login({
      password: 'admin123',
      username: 'admin'
    })

    expect(session.user.name).toBe('Demo Admin')
    expect(useAuthStore.getState().isAuthenticated()).toBe(true)
    expect(localStorage.getItem(STORAGE_KEYS.accessToken)).toContain('admin-access-token')
  })

  it('checks permissions', async () => {
    await useAuthStore.getState().login({
      password: 'admin123',
      username: 'admin'
    })

    expect(useAuthStore.getState().hasPermission(PERMISSIONS.settingsUpdate)).toBe(true)
    expect(useAuthStore.getState().hasAnyPermission(['settings:view'])).toBe(true)
  })
})
