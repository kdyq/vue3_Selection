import type { ApiResponse } from '@/api/types'

export interface Profile {
  userId: number
  username: string
  name: string
  phone: string
  avatar: string
  roles: string[]
  updatedAt: string | null
}

export interface ProfileUpdatePayload {
  name: string
  phone: string
  avatar: string
}

export type ProfileResponse = ApiResponse<Profile>
