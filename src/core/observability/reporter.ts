export interface ErrorReport {
  requestId: string
  method: string
  path: string
  httpStatus?: number
  businessCode?: number
  errorType: 'business' | 'network'
}

export interface ErrorReporter {
  capture(report: ErrorReport): void
}

const browserReporter: ErrorReporter = {
  capture(report) {
    window.dispatchEvent(
      new CustomEvent<ErrorReport>('selection:error', { detail: report }),
    )
  },
}

let reporter: ErrorReporter = browserReporter

export function setErrorReporter(nextReporter: ErrorReporter) {
  reporter = nextReporter
}

export function reportError(report: ErrorReport) {
  reporter.capture(report)
}

export function requestReference(requestId: string) {
  return requestId ? `（请求 ID：${requestId.slice(0, 12)}）` : ''
}
