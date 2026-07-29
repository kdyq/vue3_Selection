import type { RouteRecordRaw } from 'vue-router'

export type PermissionCode = string

export function canAccessButton(buttons: readonly PermissionCode[], code: PermissionCode): boolean {
  return buttons.includes(code)
}

export function filterRoutesByPermissions(
  routes: RouteRecordRaw[],
  allowedRouteNames: readonly PermissionCode[],
): RouteRecordRaw[] {
  return routes.reduce<RouteRecordRaw[]>((matchedRoutes, route) => {
    if (!route.name || !allowedRouteNames.includes(String(route.name))) {
      return matchedRoutes
    }

    const matchedRoute = { ...route }
    if (route.children?.length) {
      matchedRoute.children = filterRoutesByPermissions(route.children, allowedRouteNames)
    }
    matchedRoutes.push(matchedRoute)
    return matchedRoutes
  }, [])
}
