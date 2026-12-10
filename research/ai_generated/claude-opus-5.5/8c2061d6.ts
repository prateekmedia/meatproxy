export type TaskResult<T> =
  | { ok: true; value: T }
  | { ok: false; error: unknown }

export const runTask = async <T>(
  task: () => Promise<T>,
  cleanUp?: () => void
): Promise<TaskResult<T>> => {
  try {
    const value = await task()
    return { ok: true, value }
  } catch (error) {
    return { ok: false, error }
  } finally {
    cleanUp?.()
  }
}
