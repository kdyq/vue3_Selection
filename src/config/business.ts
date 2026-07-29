export const SUCCESS_BUSINESS_CODE_MIN = 200

export const uploadPolicy = {
  imageTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  maxSizeBytes: 4 * 1024 * 1024,
} as const
