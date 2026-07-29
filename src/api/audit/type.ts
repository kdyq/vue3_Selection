import type { ApiResponse, PageData } from '@/api/types'

export interface AuditRecord {
  id: number
  requestId: string
  actorUserId: number | null
  actorUsername: string | null
  action: string
  resourceType: string
  resourceId: string | null
  result: 'success' | 'failure'
  businessCode: number
  durationMs: number
  safeDetail: string | null
  occurredAt: string
}

export type AuditResponse = ApiResponse<PageData<AuditRecord>>
