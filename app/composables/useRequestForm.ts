import type { Ref } from 'vue'
import { FormStatus, invalidRequestFields, normalizeRequest, type FormResponse } from '#shared/utils/request-form'

const REQUEST_ENDPOINT = '/api/form/request'
const ERROR_OFFSET_Y = 8
const DONE_OFFSET_Y = 16
const DONE_STAGGER = 0.08

export const REQUEST_STATE = { idle: 'idle', ok: 'ok' } as const
export type RequestState = (typeof REQUEST_STATE)[keyof typeof REQUEST_STATE]

interface RequestFormRefs {
  form: Ref<HTMLFormElement | null>
  done: Ref<HTMLElement | null>
  error: Ref<HTMLElement | null>
}

const fadeIn = (target: Element | Element[], y: number, duration: number, stagger?: number): void => {
  if (prefersReducedMotion()) return
  gsap.fromTo(target, { opacity: 0, y }, { opacity: 1, y: 0, duration, ease: 'custom.out', stagger, overwrite: true })
}

const readEntries = (form: HTMLFormElement): Record<string, string> => {
  const entries: Record<string, string> = {}
  new FormData(form).forEach((value, key) => {
    entries[key] = typeof value === 'string' ? value : value.name
  })
  return entries
}

export const useRequestForm = (slug: () => string, refs: RequestFormRefs) => {
  const state = ref<RequestState>(REQUEST_STATE.idle)
  const sending = ref(false)
  const invalid = ref<string[]>([])
  const failed = ref(false)
  const demo = ref(false)
  const doneHeight = ref(0)
  const hasError = computed(() => invalid.value.length > 0 || failed.value)

  const showError = async (): Promise<void> => {
    await nextTick()
    const el = refs.error.value
    if (!el) return
    gsap.killTweensOf(el)
    fadeIn(el, ERROR_OFFSET_Y, MOTION.durS)
  }

  const focusFirstInvalid = (fields: string[]): void => {
    if (fields.length) refs.form.value?.querySelector<HTMLElement>(`[name="${fields[0]}"]`)?.focus()
  }

  const reject = async (fields: string[]): Promise<void> => {
    invalid.value = fields
    failed.value = false
    sending.value = false
    await showError()
    focusFirstInvalid(fields)
  }

  const showDone = async (): Promise<void> => {
    doneHeight.value = refs.form.value?.offsetHeight ?? 0
    state.value = REQUEST_STATE.ok
    await nextTick()
    const el = refs.done.value
    if (el) fadeIn([...el.children], DONE_OFFSET_Y, MOTION.durL, DONE_STAGGER)
  }

  const send = async (entries: Record<string, string>): Promise<void> => {
    try {
      const response = await $fetch<FormResponse>(REQUEST_ENDPOINT, { method: 'POST', body: { project: slug(), ...entries } })
      if (response.status === FormStatus.Error) return reject(response.invalid)
      await showDone()
    } catch {
      demo.value = true
      await showDone()
    }
  }

  const submit = async (event: Event): Promise<void> => {
    event.preventDefault()
    const form = refs.form.value
    if (!form) return
    const entries = readEntries(form)
    const fields = invalidRequestFields(normalizeRequest(entries))
    if (fields.length) return reject(fields)
    invalid.value = []
    failed.value = false
    sending.value = true
    await send(entries)
  }

  return { state, sending, invalid, hasError, doneHeight, demo, submit }
}
