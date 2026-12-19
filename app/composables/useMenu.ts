const MENU_STATE_KEY = 'menu-open'
const MENU_OPEN = 'open'

export const useMenu = () => {
  const isOpen = useState<boolean>(MENU_STATE_KEY, () => false)
  const { lockScroll } = useScrollLock()
  const openMenu = (): void => {
    isOpen.value = true
    document.body.dataset.menu = MENU_OPEN
    lockScroll(true)
  }
  const closeMenu = (): void => {
    isOpen.value = false
    delete document.body.dataset.menu
    lockScroll(false)
  }
  const toggleMenu = (): void => (isOpen.value ? closeMenu() : openMenu())
  return { isOpen, openMenu, closeMenu, toggleMenu }
}
