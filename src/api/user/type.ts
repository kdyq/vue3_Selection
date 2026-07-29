// 用户接口相关参数 ts 类型

// 用户登录接口
export interface loginFormData {
  username: string
  password: string
}
import type { ApiResponse } from '@/api/types'

// 登录接口返回数据类型
export interface V2TokenPair {
  accessToken: string
  refreshToken: string
  tokenType: 'Token'
  expiresIn: number
}

export type loginResponseData = ApiResponse<V2TokenPair>

// 定义用户信息返回数据类型
export interface UserInfo {
  routes: string[]
  buttons: string[]
  roles: string[]
  name: string
  avatar: string
}

export type userInfoResponseData = ApiResponse<UserInfo>
