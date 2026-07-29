import { SUCCESS_BUSINESS_CODE_MIN } from '@/config/business'

export function isSuccessfulBusinessCode(code: number): boolean {
  return code === SUCCESS_BUSINESS_CODE_MIN
}
