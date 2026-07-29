import request from '@/utils/request'
import type { EmptyApiResponse } from '@/api/types'
import type { ProfileResponse, ProfileUpdatePayload } from './type'

export const reqProfile = () => request.get<unknown, ProfileResponse>('/admin/profile')
export const reqUpdateProfile = (payload: ProfileUpdatePayload) =>
  request.put<unknown, EmptyApiResponse>('/admin/profile', payload)
export const reqChangePassword = (payload: {
  oldPassword: string
  newPassword: string
  confirmPassword: string
}) => request.post<unknown, EmptyApiResponse>('/admin/profile/change-password', payload)
