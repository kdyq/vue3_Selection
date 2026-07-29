import { describe, expect, it } from 'vitest'
import { isSuccessfulBusinessCode } from './response'

describe('business response boundary', () => {
  it('only accepts the successful compatibility business code', () => {
    expect(isSuccessfulBusinessCode(200)).toBe(true)
    expect(isSuccessfulBusinessCode(201)).toBe(false)
    expect(isSuccessfulBusinessCode(206)).toBe(false)
    expect(isSuccessfulBusinessCode(207)).toBe(false)
    expect(isSuccessfulBusinessCode(209)).toBe(false)
    expect(isSuccessfulBusinessCode(199)).toBe(false)
  })
})
