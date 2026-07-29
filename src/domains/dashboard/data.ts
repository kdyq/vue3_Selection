import { inject, type InjectionKey, type Ref } from 'vue'
import { dedupedGet } from '@/utils/request'
import type { ApiResponse } from '@/api/types'

interface DataBlock<T> {
  source: string
  unit: string
  timeRange: string
  isDemo: boolean
  data: T
}

export interface DashboardData {
  meta: {
    updatedAt: string
    timezone: string
    datasetVersion: string
    cacheTtlSeconds: number
    cacheHit: boolean
    queryDurationMs: number
  }
  summary: DataBlock<Record<string, number>>
  ranking: DataBlock<{ name: string; value: number }[]>
  annualTrend: DataBlock<{ labels: string[]; values: number[] }>
  age: DataBlock<{ label: string; value: number }[]>
  gender: DataBlock<{ label: string; value: number }[]>
  channels: DataBlock<{ label: string; value: number }[]>
  futureTrend: DataBlock<{ labels: string[]; values: number[] }>
  map: DataBlock<{ name: string; value: number }[]>
}

export const dashboardDataKey: InjectionKey<Ref<DashboardData | null>> = Symbol('dashboard-data')
export const reqDashboardOverview = () =>
  dedupedGet<ApiResponse<DashboardData>>('/admin/dashboard/overview')
export const useDashboardData = () => {
  const state = inject(dashboardDataKey)
  if (!state?.value) throw new Error('dashboard data is not ready')
  return state.value
}
