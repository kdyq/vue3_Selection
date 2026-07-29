import { describe, expect, it } from 'vitest'
import type { RouteRecordRaw } from 'vue-router'
import { canAccessButton, filterRoutesByPermissions } from './permissions'

describe('ACL permission boundaries', () => {
  it('only grants configured button codes', () => {
    expect(canAccessButton(['user:add'], 'user:add')).toBe(true)
    expect(canAccessButton(['user:add'], 'user:delete')).toBe(false)
  })

  it('filters routes recursively without mutating source records', () => {
    const routes: RouteRecordRaw[] = [{
      path: '/acl', name: 'Acl', component: {}, children: [
        { path: '/acl/user', name: 'UserAcl', component: {} },
        { path: '/acl/role', name: 'RoleAcl', component: {} },
      ],
    }]

    const result = filterRoutesByPermissions(routes, ['Acl', 'UserAcl'])
    expect(result).toHaveLength(1)
    expect(result[0].children).toHaveLength(1)
    expect(result[0].children?.[0].name).toBe('UserAcl')
    expect(routes[0].children).toHaveLength(2)
  })
})
