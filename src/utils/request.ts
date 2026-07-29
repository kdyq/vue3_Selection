import axios from 'axios'
import type { AxiosResponse } from 'axios'
import type { InternalAxiosRequestConfig } from 'axios'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/store/modules/user'
import pinia from '@/store'
import type { ApiResponse } from '@/api/types'
import { runtimeConfig } from '@/config/runtime'
import { isSuccessfulBusinessCode } from '@/core/http/response'
import {
  reportError,
  requestReference,
} from '@/core/observability/reporter'

const request = axios.create({
  baseURL: runtimeConfig.apiBaseUrl,
  timeout: runtimeConfig.requestTimeout,
})
type RetryableConfig = InternalAxiosRequestConfig & { _authRetry?: boolean }
let refreshPromise: Promise<string> | null = null
const pendingReads = new Map<string, Promise<unknown>>()

export function dedupedGet<T>(
  url: string,
  params?: Record<string, unknown>,
): Promise<T> {
  const key = `${url}:${JSON.stringify(params || {})}`
  const existing = pendingReads.get(key)
  if (existing) return existing as Promise<T>
  const pending = request
    .get<unknown, T>(url, { params })
    .finally(() => pendingReads.delete(key))
  pendingReads.set(key, pending)
  return pending
}

async function refreshAccessToken(): Promise<string> {
  const refreshToken = localStorage.getItem('refresh-token')
  if (!refreshToken) throw new Error('缺少刷新令牌')
  const response = await axios.post<
    { refreshToken: string },
    AxiosResponse<ApiResponse<{ accessToken: string; refreshToken: string }>>
  >(`${runtimeConfig.apiBaseUrl}/admin/auth/v2/refresh`, { refreshToken })
  if (response.data.code !== 200) throw new Error(response.data.message)
  useUserStore(pinia).setTokens(
    response.data.data.accessToken,
    response.data.data.refreshToken,
  )
  return response.data.data.accessToken
}

request.interceptors.request.use(
  (config) => {
    const userStore = useUserStore(pinia)

    if (userStore.token) {
      config.headers.token = userStore.token
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

request.interceptors.response.use(
  async (response) => {
    const responseData = response.data as ApiResponse<unknown>
    const { code, message } = responseData

    if (!isSuccessfulBusinessCode(code)) {
      const original = response.config as RetryableConfig
      const requestId = String(response.headers['x-request-id'] || '')
      if (
        code === 206 &&
        !original._authRetry &&
        !original.url?.includes('/admin/auth/v2/')
      ) {
        original._authRetry = true
        refreshPromise ??= refreshAccessToken().finally(() => {
          refreshPromise = null
        })
        try {
          const accessToken = await refreshPromise
          original.headers.Token = accessToken
          return request(original)
        } catch {
          useUserStore(pinia).clearSession()
        }
      }
      if (code === 209 && !original.url?.includes('/admin/acl/index/info')) {
        const userStore = useUserStore(pinia)
        try {
          await userStore.userInfo()
        } catch {
          userStore.clearSession()
        }
      }
      reportError({
        requestId,
        method: original.method?.toUpperCase() || 'UNKNOWN',
        path: original.url || '',
        httpStatus: response.status,
        businessCode: code,
        errorType: 'business',
      })
      ElMessage({
        type: 'error',
        message: `${message}${requestReference(requestId)}`,
      })

      return Promise.reject(new Error(message))
    }

    return responseData as unknown as AxiosResponse
  },
  (error) => {
    let message = '网络出现问题'
    const status = error.response?.status
    const requestId = String(error.response?.headers?.['x-request-id'] || '')

    switch (status) {
      case 401:
        message = 'Token 过期'
        break
      case 403:
        message = '无权访问'
        break
      case 404:
        message = '请求地址错误'
        break
      case 500:
        message = '服务器出现问题'
        break
    }

    ElMessage({
      type: 'error',
      message: `${message}${requestReference(requestId)}`,
    })
    reportError({
      requestId,
      method: error.config?.method?.toUpperCase() || 'UNKNOWN',
      path: error.config?.url || '',
      httpStatus: status,
      errorType: 'network',
    })

    return Promise.reject(error)
  },
)

export default request
