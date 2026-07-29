// 角色管理模块接口
import request from '@/utils/request'
import type { RoleResponseData, RoleData, MenuResponseData } from './type'
import type { EmptyApiResponse } from '@/api/types'
// 枚举地址
enum API {
  // 获取全部的角色接口
  ALLROLE_URL = '/admin/acl/role/',
  // 新增角色的接口地址
  ADDROLE_URL = '/admin/acl/role/save',
  // 更新已有的角色
  UPDATEROLE_URL = '/admin/acl/role/update',
  // 获取全部菜单与按钮数据
  ALLPERMISSION_URL = '/admin/acl/permission/toAssign/',
  // 给响应的角色分配权限
  SETPERMISSION_URL = '/admin/acl/permission/doAssign?',
  // 删除已有的角色
  REMOVEROLE_URL = '/admin/acl/role/remove/',
}

// 获取全部的角色
export const reqAllRoleList = (page: number, limit: number, roleName: string) =>
  request.get<unknown, RoleResponseData>(API.ALLROLE_URL + `${page}/${limit}?roleName=${roleName}`)

// 添加或更新角色
export const reqAddOrUpdateRole = (data: RoleData) => {
  if (data.id) {
    return request.put<RoleData, EmptyApiResponse>(API.UPDATEROLE_URL, data)
  } else {
    return request.post<RoleData, EmptyApiResponse>(API.ADDROLE_URL, data)
  }
}

// 获取全部菜单与按钮数据接口
export const reqAllMenuList = (roleId: number) => {
  return request.get<unknown, MenuResponseData>(API.ALLPERMISSION_URL + roleId)
}

// 给角色分配权限接口
export const reqSetPermission = (roleId: number, permissionId: number[]) =>
  request.post<undefined, EmptyApiResponse>(API.SETPERMISSION_URL + `roleId=${roleId}&permissionId=${permissionId}`)

// 删除已有角色
export const reqRemoveRole = (roleId: number) =>
  request.delete<unknown, EmptyApiResponse>(API.REMOVEROLE_URL + roleId)
