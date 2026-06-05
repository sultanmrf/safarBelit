export const useDelayedLoader = (delay = 500) => {
  const pending = ref(false)

  const run = async <T>(func: () => Promise<T>): Promise<T> => {
    let timer: ReturnType<typeof setTimeout> | null = null

    timer = setTimeout(() => {
      pending.value = true
    }, delay)

    try {
      const result = await func()
      return result
    } finally {
      if (timer) clearTimeout(timer)
      pending.value = false
    }
  }

  return {
    pending,
    run
  }
}
