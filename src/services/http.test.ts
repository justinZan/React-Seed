import { AxiosError } from 'axios'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { configureHttpClient, HttpError, request } from '@/services/http'

describe('http service', () => {
  beforeEach(() => {
    configureHttpClient({
      getAccessToken: () => null,
      onError: undefined,
      onUnauthorized: undefined,
      refreshToken: undefined
    })
  })

  it('normalizes timeout errors through error handler', async () => {
    const onError = vi.fn()
    configureHttpClient({ onError })

    await expect(
      request('/timeout', {
        adapter: () => Promise.reject(new AxiosError('timeout', 'ECONNABORTED'))
      })
    ).rejects.toThrow(HttpError)
    expect(onError).toHaveBeenCalledTimes(1)
  })
})
