export interface ApiResponse<T> {
  code: number
  message: string
  ok: boolean
  data: T
}

export type EmptyApiResponse = ApiResponse<null>

export interface PageData<T> {
  records: T[]
  total: number
  size: number
  current: number
  pages: number
}

export interface PageRequest {
  page: number
  limit: number
}

export type Id = number | string
