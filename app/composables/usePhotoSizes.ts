import type { Ref } from 'vue'
import type { Image } from '#shared/types/common'

const ZOOM_SCALE = 1.2
const HOVER_SCALE = 1.1

interface PhotoSizeOptions {
  image: Image
  zoom: boolean
  hover: boolean
}

export const usePhotoSizes = (imgRef: Ref<HTMLImageElement | null>, options: () => PhotoSizeOptions): Ref<string | undefined> => {
  const sizes = ref<string>()
  let observer: ResizeObserver | undefined
  const measure = (): void => {
    const img = imgRef.value
    const { image, zoom, hover } = options()
    if (!img || !image.width || !image.height || !img.offsetWidth || !img.offsetHeight) return
    const width = Math.max(img.offsetWidth, (img.offsetHeight * image.width) / image.height)
    const scale = zoom ? ZOOM_SCALE : hover ? HOVER_SCALE : 1
    sizes.value = `${Math.ceil(width * scale)}px`
  }
  onMounted(() => {
    measure()
    if (!imgRef.value) return
    observer = new ResizeObserver(measure)
    observer.observe(imgRef.value)
  })
  onBeforeUnmount(() => observer?.disconnect())
  return sizes
}
