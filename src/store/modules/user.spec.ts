import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

const mocks = vi.hoisted(() => ({
  reqLogout: vi.fn(),
}))

vi.mock('@/api/user', () => ({
  reqLogin: vi.fn(),
  reqUserInfo: vi.fn(),
  reqLogout: mocks.reqLogout,
}))
vi.mock('@/router', () => ({
  default: {
    hasRoute: vi.fn(() => false),
    removeRoute: vi.fn(),
    addRoute: vi.fn(),
  },
}))
vi.mock('@/router/routers', () => ({
  constantRoute: [],
  asyncRoute: [],
  anyRoute: {},
}))
vi.mock('@/domains/acl/permissions', () => ({
  filterRoutesByPermissions: vi.fn(() => []),
}))

import { useUserStore } from './user'

describe('user authentication state', () => {
  beforeEach(() => {
    localStorage.clear()
    mocks.reqLogout.mockReset()
    setActivePinia(createPinia())
  })

  it('clears local credentials when server revoke fails', async () => {
    const store = useUserStore()
    store.setTokens('access-token', 'refresh-token')
    mocks.reqLogout.mockRejectedValueOnce(new Error('network unavailable'))

    await expect(store.userLogout()).rejects.toThrow('network unavailable')
    expect(store.token).toBe('')
    expect(localStorage.getItem('token')).toBeNull()
    expect(localStorage.getItem('refresh-token')).toBeNull()
  })
})
