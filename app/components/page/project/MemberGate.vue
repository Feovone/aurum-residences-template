<script setup lang="ts">
import type { Site } from '#shared/types/site'

const props = defineProps<{
  slug: string
  copy: Site['membership']
  privacyHref: string
  privacyLabel: string
}>()

const HEIGHT_PROPERTY = 'height'
const GOOGLE_PATHS = [
  { fill: '#4285F4', d: 'M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z' },
  { fill: '#34A853', d: 'M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z' },
  { fill: '#FBBC05', d: 'M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z' },
  { fill: '#EA4335', d: 'M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z' },
] as const
const APPLE_PATH = 'M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z'

const { isMember, becomeMember } = useMember()
const opening = ref(false)
const sending = ref(false)
const failed = ref(false)
const titleId = useId()
const errorId = useId()
const rootRef = ref<HTMLElement | null>(null)
const bodyRef = ref<HTMLElement | null>(null)
const { refresh } = useRefreshReveals(rootRef)
const open = computed(() => isMember.value || opening.value)

const unlock = (): void => {
  const body = bodyRef.value
  if (!body || prefersReducedMotion()) {
    becomeMember()
    return
  }
  body.style.height = `${body.offsetHeight}px`
  opening.value = true
  requestAnimationFrame(() => {
    body.style.height = `${body.scrollHeight}px`
  })
  const onEnd = (event: TransitionEvent): void => {
    if (event.target !== body || event.propertyName !== HEIGHT_PROPERTY) return
    body.removeEventListener('transitionend', onEnd)
    body.style.height = ''
    becomeMember()
    opening.value = false
    refresh()
  }
  body.addEventListener('transitionend', onEnd)
}

const onSubmit = async (event: Event): Promise<void> => {
  event.preventDefault()
  if (!(event.currentTarget instanceof HTMLFormElement)) return
  sending.value = true
  const ok = await submitMemberForm(props.slug, event.currentTarget)
  sending.value = false
  failed.value = !ok
  if (ok) unlock()
}
</script>

<template>
  <div ref="rootRef" class="gate" :data-open="open ? '' : undefined" :data-opening="opening ? '' : undefined">
    <div ref="bodyRef" class="body" :inert="!open" :aria-hidden="open ? undefined : true">
      <div class="inner">
        <slot />
      </div>
    </div>
    <div v-if="!isMember" class="fold" :data-closing="opening ? '' : undefined">
      <section data-tone="light" class="band" :aria-labelledby="titleId">
        <div class="content">
          <IconEmblem class="emblem" />
          <div :id="titleId">
            <UiTitle :script="copy.title.script" :text="copy.title.text" class="title" />
          </div>
          <p class="t-p text" data-scroll-reveal-type="p">{{ copy.text }}</p>
          <div class="column">
            <ButtonAction class="provider" @click="unlock">
              <svg class="mark" viewBox="0 0 18 18" aria-hidden="true">
                <path v-for="path in GOOGLE_PATHS" :key="path.fill" :fill="path.fill" :d="path.d" />
              </svg>
              {{ copy.google }}
            </ButtonAction>
            <ButtonAction class="provider" @click="unlock">
              <svg class="mark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path :d="APPLE_PATH" />
              </svg>
              {{ copy.apple }}
            </ButtonAction>
            <p class="t-label or" data-scroll-reveal-type="p"><span>{{ copy.or }}</span></p>
            <form novalidate class="form" @submit="onSubmit">
              <label class="field">
                <span class="t-label">{{ copy.emailLabel }}</span>
                <input
                  class="input"
                  type="email"
                  name="email"
                  autocomplete="email"
                  required
                  :aria-invalid="failed || undefined"
                  :aria-describedby="failed ? errorId : undefined"
                >
              </label>
              <input class="trap" name="company" tabindex="-1" autocomplete="off" aria-hidden="true">
              <p v-if="failed" :id="errorId" class="t-legal error" role="alert">{{ copy.error }}</p>
              <ButtonAction type="submit" variant="primary" class="submit" :disabled="sending">
                {{ sending ? copy.sending : copy.emailButton }}
              </ButtonAction>
            </form>
            <p class="t-legal consent" data-scroll-reveal-type="p">
              {{ copy.consent }}
              <NuxtLink :to="privacyHref" target="_blank" rel="noopener" class="link">{{ privacyLabel }}</NuxtLink>.
            </p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.body,.gate{position:relative}
.body{height:calc(var(--svh)*60);overflow:clip;transition:height var(--dur-l) var(--custom-ease-out)}
@media (max-width:1023px){.body{height:calc(var(--svh)*50)}}
.gate[data-open]:not([data-opening]) .body{height:auto;overflow:visible}
.inner{filter:blur(.375rem);transition:filter var(--dur-l) var(--custom-ease-out)}
.gate[data-open] .inner{filter:none}
.body:after{background:linear-gradient(180deg,hsla(0,0%,100%,0) 0,var(--c-white) 100%);content:"";inset:0;pointer-events:none;position:absolute;transition:opacity var(--dur-l) var(--custom-ease-out);z-index:1}
.gate[data-open] .body:after{opacity:0}
.fold{display:grid;grid-template-rows:1fr;transition:grid-template-rows var(--dur-l) var(--custom-ease-out),opacity var(--dur-s) var(--custom-ease-out)}
.fold[data-closing]{grid-template-rows:0fr;opacity:0}
.band{background:var(--c-white);color:var(--fg);min-height:0;overflow:hidden}
.content{display:grid;justify-items:center;padding:.5rem var(--seg-pad) var(--s-sec);text-align:center}
@media (min-width:1024px){.content{padding-left:var(--seg-pad);padding-right:calc(var(--seg-pad))}}
.emblem{color:var(--fg);height:2rem;width:auto}
.title{margin-top:var(--s-lab)}
.text{color:var(--muted);margin-top:1rem;max-width:44ch}
.column{display:grid;gap:.75rem;margin-top:2.5rem;text-align:left;width:25rem}
@media (max-width:1023px){.column{margin-top:2rem;width:100%}}
.provider+.provider{margin-top:-.25rem}
.provider{width:100%}
.mark{flex:none;height:1rem;width:1rem}
.or{align-items:center;color:var(--muted);display:flex;gap:1rem;margin-block:.5rem}
.or:after,.or:before{background:var(--line);content:"";flex:1;height:1px}
.form{display:grid;gap:.875rem}
.field{display:grid;gap:.5rem}
.input{background:transparent;border:0;border-bottom:1px solid var(--line);border-radius:0;color:var(--fg);font:400 var(--t-jost)/1.68 var(--font-fields);height:3.5rem;letter-spacing:.15em;padding:0;transition:border-color var(--dur-s) var(--custom-ease-out);width:100%}
.input:focus{border-bottom-color:var(--fg);outline:0}
.input[aria-invalid]{border-bottom-color:var(--c-error)}
.error{color:var(--c-error)}
.trap{height:1px;left:-10000px;overflow:hidden;position:absolute;width:1px}
.submit{margin-top:.25rem;width:100%}
.submit:disabled{cursor:progress}
.consent{color:var(--muted);margin-top:.25rem;text-align:center}
.link{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.25em}
@media (min-width:1024px)and (hover:hover){.link:hover{color:var(--fg)}}
@media (prefers-reduced-motion:reduce){.body,.body:after,.fold,.inner{transition:none}}

</style>
