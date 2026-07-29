import request from '@/utils/request'
import type { AuditResponse } from './type'

export interface AuditQuery {
  page: number
  limit: number
  actor?: string
  resourceType?: string
  result?: string
  startedAt?: string
  endedAt?: string
}

export const reqAuditOperations = (params: AuditQuery) =>
  request.get<unknown, AuditResponse>('/admin/audit/operations', { params })
