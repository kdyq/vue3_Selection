import { describe, expect, it } from 'vitest'
import { useRequestState } from './useRequestState'

describe('useRequestState', () => {
  it('exposes loading and clears it after a successful request', async () => {
    const state = useRequestState()
    const result = await state.run(async () => 'ok')

    expect(result).toBe('ok')
    expect(state.loading.value).toBe(false)
    expect(state.error.value).toBeNull()
  })
})
