import request from '@/utils/request'
import type { MenuParams, PermissionResponsData } from './type'
import type { EmptyApiResponse } from '@/api/types'

// 枚举地址
enum API {
  // 获取全部菜单与按钮的标识数据
  ALLPERMISSION_URL = '/admin/acl/permission',
  // 新增子菜单
  ADDMENU_URL = '/admin/acl/permission/save',
  // 更新菜单
  UPDATEMENU_URL = '/admin/acl/permission/update',
  // 删除菜单
  REMOVEMENU_URL = '/admin/acl/permission/remove/',
}

// 获取菜单数据
export const reqAllPermisson = () => request.get<unknown, PermissionResponsData>(API.ALLPERMISSION_URL)

// 添加与更新菜单的方法
export const reqAddOrUpdateMenu = (data: MenuParams) => {
  if (data.id) {
    return request.put<MenuParams, EmptyApiResponse>(API.UPDATEMENU_URL, data)
  } else {
    return request.post<MenuParams, EmptyApiResponse>(API.ADDMENU_URL, data)
  }
}

// 删除菜单
export const reqRemoveMenu = (id: number) => request.delete<unknown, EmptyApiResponse>(API.REMOVEMENU_URL + id)
