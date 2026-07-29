import { describe, expect, it, vi } from 'vitest'
import {
  reportError,
  requestReference,
  setErrorReporter,
  type ErrorReport,
} from './reporter'

describe('error reporter', () => {
  it('emits only correlation metadata through a replaceable adapter', () => {
    const capture = vi.fn<(report: ErrorReport) => void>()
    setErrorReporter({ capture })
    reportError({
      requestId: 'request-1234567890',
      method: 'GET',
      path: '/admin/dashboard/overview',
      httpStatus: 200,
      businessCode: 205,
      errorType: 'business',
    })
    expect(capture).toHaveBeenCalledWith({
      requestId: 'request-1234567890',
      method: 'GET',
      path: '/admin/dashboard/overview',
      httpStatus: 200,
      businessCode: 205,
      errorType: 'business',
    })
    expect(requestReference('request-1234567890')).toBe(
      '（请求 ID：request-1234）',
    )
  })
})
