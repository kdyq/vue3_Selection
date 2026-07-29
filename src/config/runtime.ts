/** Runtime configuration is the only frontend boundary for Vite environment values. */
export const runtimeConfig = {
  apiBaseUrl: import.meta.env.VITE_APP_BASE_API,
  requestTimeout: Number(import.meta.env.VITE_APP_REQUEST_TIMEOUT) || 5000,
} as const
