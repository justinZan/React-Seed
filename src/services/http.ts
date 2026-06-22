import axios, { AxiosHeaders, isAxiosError } from 'axios'
import type { AxiosResponse, InternalAxiosRequestConfig } from 'axios'

import { STORAGE_KEYS } from '@/constants/app'
import type { ApiResponse, HttpClientConfig, RequestOptions } from '@/types/http'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''
const DEFAULT_TIMEOUT = Number(import.meta.env.VITE_API_TIMEOUT || 10000)
const DEFAULT_RETRY_DELAY = 300
const DEFAULT_SUCCESS_CODE = 0
const DEFAULT_UNAUTHORIZED_CODES = [401, 40001]

interface InternalRequestConfig extends InternalAxiosRequestConfig {
  permission?: RequestOptions['permission']
  skipAuth?: RequestOptions['skipAuth']
  token?: RequestOptions['token']
}

let httpClientConfig: HttpClientConfig = {}

export class HttpError extends Error {
  constructor(
    message: string,
    readonly status?: number,
    readonly code?: number
  ) {
    super(message)
    this.name = 'HttpError'
  }
}

export function configureHttpClient(config: HttpClientConfig) {
  httpClientConfig = {
    ...httpClientConfig,
    ...config
  }
}

const httpClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: DEFAULT_TIMEOUT
})

function createHeaders(config: InternalRequestConfig) {
  const headers = AxiosHeaders.from(config.headers)
  const hasBody = config.data !== undefined && config.data !== null
  const isFormData = typeof FormData !== 'undefined' && config.data instanceof FormData
  const token =
    config.token ??
    httpClientConfig.getAccessToken?.() ??
    localStorage.getItem(STORAGE_KEYS.accessToken)

  if (hasBody && !isFormData && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  if (!config.skipAuth && token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  if (config.permission && !headers.has('X-Permission-Code')) {
    headers.set('X-Permission-Code', config.permission)
  }

  return headers
}

function delay(ms: number) {
  return new Promise((resolve) => globalThis.setTimeout(resolve, ms))
}

function isUnauthorizedError(error: unknown) {
  const unauthorizedCodes = httpClientConfig.unauthorizedCodes || DEFAULT_UNAUTHORIZED_CODES

  return (
    error instanceof HttpError &&
    (error.status === 401 || (error.code !== undefined && unauthorizedCodes.includes(error.code)))
  )
}

function shouldRetry(error: unknown) {
  return !(error instanceof HttpError) || (error.status !== undefined && error.status >= 500)
}

function normalizeAxiosError(error: unknown): unknown {
  if (!isAxiosError(error)) {
    return error
  }

  if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
    return new HttpError('Request timeout')
  }

  if (error.code === 'ERR_CANCELED') {
    return new HttpError('Request canceled')
  }

  const responseData = error.response?.data as Partial<ApiResponse<unknown>> | undefined
  const status = error.response?.status
  const message = responseData?.message || error.message || `Request failed with status ${status}`

  return new HttpError(message, status, responseData?.code)
}

httpClient.interceptors.request.use((config) => {
  const requestConfig = config as InternalRequestConfig
  requestConfig.headers = createHeaders(requestConfig)

  return requestConfig
})

httpClient.interceptors.response.use(
  (response: AxiosResponse<ApiResponse<unknown>>) => {
    const result = response.data
    const successCode = httpClientConfig.successCode ?? DEFAULT_SUCCESS_CODE

    if (result.code !== successCode) {
      throw new HttpError(result.message, response.status, result.code)
    }

    return response
  },
  (error: unknown) => {
    const normalizedError = normalizeAxiosError(error)

    return Promise.reject(
      normalizedError instanceof Error ? normalizedError : new HttpError('Request failed')
    )
  }
)

async function sendRequest<TData>(url: string, options: RequestOptions): Promise<TData> {
  const { permission, skipAuth, token } = options
  const axiosOptions = { ...options }
  delete axiosOptions.permission
  delete axiosOptions.retry
  delete axiosOptions.retryDelay
  delete axiosOptions.skipAuth
  delete axiosOptions.skipErrorHandler
  delete axiosOptions.skipRefreshToken
  delete axiosOptions.token

  const response = await httpClient.request<ApiResponse<TData>>({
    ...axiosOptions,
    permission,
    skipAuth,
    timeout: options.timeout ?? DEFAULT_TIMEOUT,
    token,
    url
  } as RequestOptions)

  return response.data.data
}

async function refreshAndReplay<TData>(url: string, options: RequestOptions) {
  if (options.skipRefreshToken || options.skipAuth || !httpClientConfig.refreshToken) {
    return null
  }

  const token = await httpClientConfig.refreshToken()

  if (!token) {
    return null
  }

  return sendRequest<TData>(url, {
    ...options,
    skipRefreshToken: true,
    token
  })
}

export async function request<TData>(url: string, options: RequestOptions = {}): Promise<TData> {
  const retry = options.retry ?? 0
  const retryDelay = options.retryDelay ?? DEFAULT_RETRY_DELAY

  for (let attempt = 0; attempt <= retry; attempt += 1) {
    try {
      return await sendRequest<TData>(url, options)
    } catch (error) {
      let finalError = error

      if (isUnauthorizedError(error)) {
        try {
          const replayResult = await refreshAndReplay<TData>(url, options)

          if (replayResult !== null) {
            return replayResult
          }
        } catch (refreshError) {
          finalError = refreshError
        }

        await httpClientConfig.onUnauthorized?.()
      }

      if (attempt < retry && shouldRetry(finalError)) {
        await delay(retryDelay)
        continue
      }

      if (!options.skipErrorHandler) {
        httpClientConfig.onError?.(finalError)
      }

      throw finalError
    }
  }

  throw new HttpError('Request failed')
}
