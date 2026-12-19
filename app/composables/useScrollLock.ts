export const useScrollLock = () => {
  const isLocked = useState<boolean>(STATE_KEY.scrollLocked, () => false)
  const lenis = useLenis()
  const lockScroll = (locked: boolean): void => {
    isLocked.value = locked
    if (!lenis.value) return
    if (locked) lenis.value.stop()
    else lenis.value.start()
  }
  return { lockScroll, isLocked }
}
