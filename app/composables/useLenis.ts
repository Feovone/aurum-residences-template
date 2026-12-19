import type Lenis from 'lenis'

export const useLenis = () => useState<Lenis | null>(STATE_KEY.lenis, () => null)
