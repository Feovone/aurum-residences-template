import type { Ref } from 'vue'

export const useContent = async <T>(url: string): Promise<Ref<T>> => {
  const { data, error } = await useFetch<T>(url, { key: url })
  if (error.value || !data.value) {
    throw createError({
      statusCode: error.value?.statusCode ?? 404,
      statusMessage: error.value?.statusMessage ?? 'Not found',
      fatal: true,
    })
  }
  return data as Ref<T>
}
