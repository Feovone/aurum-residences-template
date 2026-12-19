<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next'
import type { Site } from '#shared/types/site'
import type { ScheduleOptions } from '#shared/types/pages'

interface Props {
  slug: string
  budgets: string[]
  wants: string[]
  copy: Site['form']
  privacyHref: string
  schedule?: ScheduleOptions
}

const props = withDefaults(defineProps<Props>(), { schedule: undefined })

const HONEYPOT_FIELD = 'website'
const STARTED_FIELD = 'started'
const FALLBACK_ERROR = 'Please try again.'
const MESSAGE_MAX_LENGTH = 2000

const uid = useId()
const formRef = ref<HTMLFormElement | null>(null)
const doneRef = ref<HTMLElement | null>(null)
const errRef = ref<HTMLElement | null>(null)
const wantRef = ref<HTMLSelectElement | null>(null)
const startedRef = ref<HTMLInputElement | null>(null)

const { state, sending, invalid, hasError, doneHeight, demo, submit } = useRequestForm(
  () => props.slug,
  { form: formRef, done: doneRef, error: errRef },
)
const errorText = computed(() => props.copy.error || FALLBACK_ERROR)

const fieldId = (name: string): string => `${uid}-${name}`
const invalidAttrs = (name: string): Record<string, string | boolean | undefined> => ({
  'aria-invalid': invalid.value.includes(name) || undefined,
  'aria-describedby': invalid.value.includes(name) ? `${uid}-err` : undefined,
})

useWantPreselect(wantRef)

onMounted(() => {
  if (startedRef.value) startedRef.value.value = String(Date.now())
})
</script>

<template>
  <div
    v-if="state === REQUEST_STATE.ok"
    ref="doneRef"
    class="done"
    :style="{ minHeight: doneHeight ? `${doneHeight}px` : undefined }"
    role="status"
  >
    <p class="t-label done-title">{{ props.copy.doneTitle }}</p>
    <p class="t-p">{{ demo ? props.copy.demoText : props.copy.doneText }}</p>
  </div>
  <form v-else ref="formRef" novalidate class="form" @submit="submit">
    <div class="row">
      <div class="field">
        <label :for="fieldId('name')" class="t-label">Full name</label>
        <input :id="fieldId('name')" name="name" required autocomplete="name" class="input" v-bind="invalidAttrs('name')">
      </div>
      <div class="field">
        <label :for="fieldId('phone')" class="t-label">Phone or WhatsApp</label>
        <input :id="fieldId('phone')" name="phone" type="tel" required autocomplete="tel" class="input" v-bind="invalidAttrs('phone')">
      </div>
    </div>
    <div class="row">
      <div class="field">
        <label :for="fieldId('email')" class="t-label">Email</label>
        <input :id="fieldId('email')" name="email" type="email" required autocomplete="email" class="input" v-bind="invalidAttrs('email')">
      </div>
      <div class="field">
        <label :for="fieldId('bedrooms')" class="t-label">Bedrooms</label>
        <span class="select-wrap">
          <select :id="fieldId('bedrooms')" name="bedrooms" class="input">
            <option v-for="option in props.copy.bedrooms" :key="option">{{ option }}</option>
          </select>
          <ChevronDown class="chevron" aria-hidden="true" />
        </span>
      </div>
    </div>
    <div class="row">
      <div class="field">
        <label :for="fieldId('budget')" class="t-label">Budget</label>
        <span class="select-wrap">
          <select :id="fieldId('budget')" name="budget" class="input">
            <option v-for="option in props.budgets" :key="option">{{ option }}</option>
          </select>
          <ChevronDown class="chevron" aria-hidden="true" />
        </span>
      </div>
      <div class="field">
        <label :for="fieldId('want')" class="t-label">I want to</label>
        <span class="select-wrap">
          <select :id="fieldId('want')" ref="wantRef" name="want" class="input">
            <option v-for="option in props.wants" :key="option">{{ option }}</option>
          </select>
          <ChevronDown class="chevron" aria-hidden="true" />
        </span>
      </div>
    </div>
    <div v-if="props.schedule" class="row">
      <div class="field">
        <label :for="fieldId('day')" class="t-label">Preferred day</label>
        <span class="select-wrap">
          <select :id="fieldId('day')" name="day" class="input">
            <option v-for="option in props.schedule.days" :key="option">{{ option }}</option>
          </select>
          <ChevronDown class="chevron" aria-hidden="true" />
        </span>
      </div>
      <div class="field">
        <label :for="fieldId('time')" class="t-label">Preferred time (Miami)</label>
        <span class="select-wrap">
          <select :id="fieldId('time')" name="time" class="input">
            <option v-for="option in props.schedule.times" :key="option">{{ option }}</option>
          </select>
          <ChevronDown class="chevron" aria-hidden="true" />
        </span>
      </div>
    </div>
    <div class="row">
      <div class="field">
        <label :for="fieldId('country')" class="t-label"> Country <span class="optional">(optional)</span></label>
        <input :id="fieldId('country')" name="country" autocomplete="country-name" class="input">
      </div>
      <div class="field">
        <label :for="fieldId('source')" class="t-label">How did you hear about us</label>
        <span class="select-wrap">
          <select :id="fieldId('source')" name="source" class="input">
            <option v-for="option in props.copy.sources" :key="option">{{ option }}</option>
          </select>
          <ChevronDown class="chevron" aria-hidden="true" />
        </span>
      </div>
    </div>
    <div class="field">
      <label :for="fieldId('message')" class="t-label"> Message <span class="optional">(optional)</span></label>
      <textarea :id="fieldId('message')" name="message" rows="1" :maxlength="MESSAGE_MAX_LENGTH" class="input message" />
    </div>
    <div class="trap" aria-hidden="true">
      <label> Website <input :name="HONEYPOT_FIELD" tabindex="-1" autocomplete="off"></label>
    </div>
    <input ref="startedRef" type="hidden" :name="STARTED_FIELD" value="0">
    <div class="foot">
      <p class="t-legal consent" data-scroll-reveal-type="p">
        By sending this form you agree<br> to our
        <NuxtLink :to="props.privacyHref" target="_blank" rel="noopener" class="link">Privacy Policy</NuxtLink>.
      </p>
      <div class="send">
        <ButtonAction type="submit" variant="primary" :disabled="sending" class="submit">Send request</ButtonAction>
        <p :id="`${uid}-err`" ref="errRef" class="t-legal error" role="alert" :hidden="!hasError">{{ errorText }}</p>
      </div>
    </div>
  </form>
</template>

<style scoped>
.form{align-content:start;gap:.875rem}
.form,.row{display:grid}
.row{gap:2rem}
@media (min-width:1024px){.row{-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);grid-template-columns:1fr 1fr}}
@media (max-width:1023px){.row{gap:.875rem}}
.field{display:grid;gap:.5rem;min-width:0}
.input{background:transparent;border:0;border-bottom:1px solid var(--line);border-radius:0;color:var(--fg);font:400 var(--t-jost)/1.68 var(--font-fields);height:3.5rem;letter-spacing:.15em;padding:0;transition:border-color var(--dur-s) var(--custom-ease-out);width:100%}
.input:focus{border-bottom-color:var(--fg);outline:0}
.input[aria-invalid]{border-bottom-color:var(--c-error)}
.message{display:block;height:auto;max-height:15rem;min-height:3.5rem;padding-block:.75rem;resize:none;field-sizing:content}
.trap{height:1px;left:-10000px;overflow:hidden;position:absolute;width:1px}
.optional{color:var(--faint)}
.select-wrap{display:block;position:relative}
.select-wrap select{-webkit-appearance:none;-moz-appearance:none;appearance:none;cursor:pointer;padding-right:2rem}
.select-wrap option{color:var(--c-navy)}
.chevron{color:var(--fg);height:1rem;pointer-events:none;position:absolute;right:.25rem;top:50%;translate:0 -50%;width:1rem}
.foot{align-items:center;display:flex;gap:1rem;justify-content:space-between;margin-top:1rem}
@media (max-width:1023px){.foot{align-items:stretch;flex-direction:column;gap:1.5rem}}
.consent{color:var(--muted)}
.link{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.25em}
@media (min-width:1024px)and (hover:hover){.link:hover{color:var(--fg)}}
.send{flex:none;position:relative}
@media (max-width:1023px){.submit{width:100%}}
.submit:disabled{cursor:progress;opacity:.6}
.link:focus-visible,.submit:focus-visible{outline:1px solid var(--fg);outline-offset:.1875rem}
.error{color:var(--c-error);margin-top:1rem;position:absolute;right:0;text-align:right;top:100%}
@media (min-width:1024px){.error{white-space:nowrap}}
@media (max-width:1023px){.error{margin-top:.8rem}}
.done{align-content:start;border-top:1px solid var(--line);display:grid;gap:.75rem;padding-top:1.5rem}
.done-title{color:var(--fg)}
</style>
