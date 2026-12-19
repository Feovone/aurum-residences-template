<script setup lang="ts">
import type { Map as MapLibreMap, Marker, PaddingOptions, StyleSpecification } from 'maplibre-gl'
import { Minus, Plus } from 'lucide-vue-next'
import 'maplibre-gl/dist/maplibre-gl.css'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'

const props = defineProps<{ coords: { lat: number, lng: number }, name: string, line?: string }>()
const emit = defineEmits<{ failed: [] }>()

const MAP_ZOOM = 13.5
const DESKTOP_MIN_WIDTH = 1024
const MOBILE_PAD_WIDTH = 560
const ATTRIB_SELECTOR = '.maplibregl-ctrl-attrib'
const ATTRIB_EXPANDED = 'maplibregl-compact-show'
const PIN_MARKUP = '<span class="lm-dot"><span class="lm-ring"></span></span><span class="lm-plate"><span class="t-label lm-name"></span><span class="t-caption lm-line"></span></span>'

const boxRef = ref<HTMLElement | null>(null)
const ready = ref(false)
const map = shallowRef<MapLibreMap | null>(null)
const marker = shallowRef<Marker | null>(null)
const disposed = ref(false)

const paddingFor = (box: HTMLElement): PaddingOptions => {
  const width = box.clientWidth
  const height = box.clientHeight
  return window.innerWidth >= DESKTOP_MIN_WIDTH
    ? { left: width * 0.35, right: 0, top: height * 0.1, bottom: height * 0.3 }
    : { left: 0, right: Math.max(0, MOBILE_PAD_WIDTH - width), top: height * 0.3, bottom: 0 }
}

const createPin = (): HTMLElement => {
  const pin = document.createElement('div')
  pin.className = 'lm-pin'
  pin.innerHTML = PIN_MARKUP
  const name = pin.querySelector('.lm-name')
  if (name) name.textContent = props.name
  const line = pin.querySelector('.lm-line')
  if (line && props.line) line.textContent = props.line
  else line?.remove()
  return pin
}

const zoom = (direction: number): void => {
  if (direction > 0) map.value?.zoomIn()
  else map.value?.zoomOut()
}

const onResize = (): void => {
  if (map.value && boxRef.value) map.value.easeTo({ padding: paddingFor(boxRef.value), duration: 0 })
}

const loadStyle = async (): Promise<StyleSpecification> => {
  const response = await fetch(LIVE_MAP_STYLE_URL)
  if (!response.ok) throw new Error(String(response.status))
  return restyleLiveMap(await response.json() as StyleSpecification)
}

const createMap = (lib: typeof import('maplibre-gl'), box: HTMLElement, style: StyleSpecification): void => {
  const center: [number, number] = [props.coords.lng, props.coords.lat]
  const instance = new lib.Map({
    container: box,
    style,
    center,
    zoom: MAP_ZOOM,
    attributionControl: { compact: true },
    cooperativeGestures: true,
    dragRotate: false,
    pitchWithRotate: false,
    touchPitch: false,
  })
  map.value = instance
  instance.touchZoomRotate.disableRotation()
  instance.setPadding(paddingFor(box))
  instance.jumpTo({ center })
  marker.value = new lib.Marker({ element: createPin(), anchor: 'left', offset: [-7, 0] }).setLngLat(center).addTo(instance)
  instance.on('load', () => {
    ready.value = true
    boxRef.value?.querySelector(ATTRIB_SELECTOR)?.classList.remove(ATTRIB_EXPANDED)
  })
  instance.on('error', () => {
    if (!ready.value) emit('failed')
  })
  window.addEventListener('resize', onResize)
}

onMounted(async () => {
  try {
    const [lib, style] = await Promise.all([import('maplibre-gl'), loadStyle()])
    if (disposed.value || !boxRef.value) return
    lib.setWorkerUrl(workerUrl)
    createMap(lib, boxRef.value, style)
  }
  catch {
    if (!disposed.value) emit('failed')
  }
})

onBeforeUnmount(() => {
  disposed.value = true
  window.removeEventListener('resize', onResize)
  marker.value?.remove()
  map.value?.remove()
  map.value = null
})
</script>

<template>
  <div class="lm-view" :data-ready="ready ? '' : undefined">
    <div ref="boxRef" class="lm-map" />
    <div v-if="ready" class="lm-zoom">
      <ButtonAction icon size="sm" aria-label="Zoom in" @click="zoom(1)">
        <Plus aria-hidden="true" />
      </ButtonAction>
      <ButtonAction icon size="sm" aria-label="Zoom out" @click="zoom(-1)">
        <Minus aria-hidden="true" />
      </ButtonAction>
    </div>
  </div>
</template>
