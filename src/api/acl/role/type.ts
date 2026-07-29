import type { ApiResponse, PageData } from '@/api/types'

// 全部数据类型
export interface RoleData {
  id?: number
  createTime?: string
  updateTime?: string
  roleName: string
  remark?: string
}

// 全部角色的数组ts类型
export type Records = RoleData[]
// 全部角色数据响应的ts类型
export type RoleResponseData = ApiResponse<PageData<RoleData> & {
  searchCount: boolean
}>

// 菜单与按钮数据的ts类型
export interface MenuData {
  id: number
  createTime: string
  updateTime: string
  pid: number
  name: string
  code: string
  toCode: string
  type: number
  status: string
  level: number
  children: MenuList
  select: boolean
}

export type MenuList = MenuData[]

// 菜单权限与按钮权限数据的ts类型
export type MenuResponseData = ApiResponse<MenuList>
