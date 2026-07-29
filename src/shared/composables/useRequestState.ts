import { computed, ref } from 'vue'

export function useRequestState() {
  const loading = ref(false)
  const error = ref<Error | null>(null)
  let activeController: AbortController | undefined

  const isEmpty = computed(() => !loading.value && error.value === null)

  async function run<T>(request: (signal: AbortSignal) => Promise<T>): Promise<T> {
    activeController?.abort()
    activeController = new AbortController()
    loading.value = true
    error.value = null
    try {
      return await request(activeController.signal)
    } catch (reason) {
      const requestError = reason instanceof Error ? reason : new Error('请求失败')
      if (requestError.name !== 'CanceledError' && requestError.name !== 'AbortError') {
        error.value = requestError
      }
      throw requestError
    } finally {
      loading.value = false
    }
  }

  function cancel() {
    activeController?.abort()
  }

  return { loading, error, isEmpty, run, cancel }
}
