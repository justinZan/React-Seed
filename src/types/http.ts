import type { AxiosRequestConfig } from 'axios'

import type { PermissionCode } from '@/types/auth'

export interface ApiResponse<TData> {
  code: number
  data: TData
  message: string
}

export type QueryValue = string | number | boolean | null | undefined

export type QueryParams = Record<string, QueryValue | QueryValue[]>

export interface RequestOptions extends Omit<AxiosRequestConfig, 'params'> {
  params?: QueryParams
  permission?: PermissionCode
  retry?: number
  retryDelay?: number
  skipAuth?: boolean
  skipErrorHandler?: boolean
  skipRefreshToken?: boolean
  timeout?: number
  token?: string | null
}

export interface HttpClientConfig {
  getAccessToken?: (() => string | null) | undefined
  onError?: ((error: unknown) => void) | undefined
  onUnauthorized?: (() => void | Promise<void>) | undefined
  refreshToken?: (() => Promise<string | null>) | undefined
  successCode?: number
  unauthorizedCodes?: number[]
}

export interface PageResult<TItem> {
  items: TItem[]
  page: number
  pageSize: number
  total: number
}
