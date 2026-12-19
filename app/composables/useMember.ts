const MEMBER_STORAGE_KEY = 'aurum-member'
const MEMBER_EVENT = 'aurum-member'
const MEMBER_STATE_KEY = 'is-member'
const MEMBER_FLAG = '1'
const GATE_RESET_PARAM = 'gate'
const STORAGE_EVENT = 'storage'

const readMembership = (): boolean => {
  try {
    if (new URLSearchParams(location.search).has(GATE_RESET_PARAM)) localStorage.removeItem(MEMBER_STORAGE_KEY)
    return localStorage.getItem(MEMBER_STORAGE_KEY) === MEMBER_FLAG
  } catch {
    return false
  }
}

export const useMember = () => {
  const isMember = useState<boolean>(MEMBER_STATE_KEY, () => false)
  const sync = (): void => {
    isMember.value = readMembership()
  }
  onMounted(() => {
    sync()
    addEventListener(MEMBER_EVENT, sync)
    addEventListener(STORAGE_EVENT, sync)
  })
  onBeforeUnmount(() => {
    removeEventListener(MEMBER_EVENT, sync)
    removeEventListener(STORAGE_EVENT, sync)
  })
  const becomeMember = (): void => {
    try {
      localStorage.setItem(MEMBER_STORAGE_KEY, MEMBER_FLAG)
    } catch {
      isMember.value = true
    }
    dispatchEvent(new Event(MEMBER_EVENT))
  }
  return { isMember, becomeMember }
}
