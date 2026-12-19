import {
  EASE,
  MOTION,
  STAGGER_STEP,
  gsap,
  prefersReducedMotion,
  resolveDuration,
  resolveEnterDelay,
  setInstantVisibility,
  type MotionAnimation,
  type RevealOptions,
} from './motion'
import { SPLIT_CLASS, splitChars, splitLines, splitWordsChars, type SplitHost } from './motion-split'

const LINE_SCRIPT_OFFSET = '2.2em'
const CHAR_ENTER_STAGGER = 0.4
const CHAR_LEAVE_STAGGER = 0.1
const ROTATE_ENTER_STAGGER = 0.4
const ROTATE_LEAVE_STAGGER = 0.15
const ROTATE_SHIFT = '10rem'
const SCALE_FROM = 0.95
const BLUR_FROM = 'blur(2px)'
const CLIP_COLLAPSED = 'inset(50% 50% 50% 50%)'
const CLIP_FULL = 'inset(0% 0% 0% 0%)'
const CLIP_IMAGE_SCALE = 1.5
const LINK_SHIFT = 125
const RISE_SHIFT = '4rem'
const SLIDE_IMAGE_SELECTOR = 'img[data-slide-image-idx]'

export type LinkRevealMode = 'reveal' | 'hide' | 'initial'

export interface LinkRevealOptions {
  stagger?: number
  duration?: number
}

const enablePointer = (el: gsap.TweenTarget): void => {
  gsap.set(el, { pointerEvents: 'auto', userSelect: 'unset' })
}

const disablePointer = (el: gsap.TweenTarget): void => {
  gsap.set(el, { pointerEvents: 'none', userSelect: 'none' })
}

const isScriptLine = (line: Element): boolean => !!line.parentElement?.classList.contains(SPLIT_CLASS.script)

const enterLines = (el: SplitHost, opts: RevealOptions): gsap.core.Tween => {
  const { lines } = splitLines(el)
  const scriptLines = lines.filter(isScriptLine)
  const plainLines = lines.filter((line) => !isScriptLine(line))
  if (scriptLines.length) gsap.set(scriptLines, { yPercent: 100, y: LINE_SCRIPT_OFFSET })
  if (plainLines.length) gsap.set(plainLines, { yPercent: 200 })
  gsap.set(el, { autoAlpha: 1 })
  return gsap.to(lines, {
    yPercent: 0,
    y: 0,
    duration: resolveDuration(opts.duration, 'durL'),
    ease: opts.ease ?? EASE.out,
    stagger: STAGGER_STEP,
    delay: resolveEnterDelay(opts.delay),
    overwrite: true,
    onStart: () => enablePointer(el),
    onComplete: () => {
      el.classList.add(SPLIT_CLASS.risen)
      gsap.set(lines, { clearProps: 'transform' })
    },
  })
}

const leaveLines = (el: SplitHost, opts: RevealOptions): gsap.core.Tween => {
  const { lines } = splitLines(el)
  el.classList.remove(SPLIT_CLASS.risen)
  return gsap.to(lines, {
    yPercent: -200,
    duration: resolveDuration(opts.duration, 'durS'),
    ease: opts.ease ?? EASE.in,
    stagger: STAGGER_STEP * 0.5,
    delay: opts.delay ?? 0,
    overwrite: true,
    onStart: () => disablePointer(el),
  })
}

export const revealLines = (el: HTMLElement, opts: RevealOptions): MotionAnimation => {
  if (prefersReducedMotion()) return setInstantVisibility(el, opts.type)
  return opts.type === 'enter' ? enterLines(el, opts) : leaveLines(el, opts)
}

const rotateChars = (chars: Element[], opts: RevealOptions): gsap.core.Tween => {
  if (opts.type === 'enter') {
    return gsap.fromTo(
      chars,
      { opacity: 0, rotateX: 90, x: ROTATE_SHIFT, transformOrigin: 'center bottom' },
      {
        opacity: 1,
        rotateX: 0,
        x: 0,
        duration: resolveDuration(opts.duration, 'durM'),
        ease: opts.ease ?? EASE.out,
        stagger: { amount: ROTATE_ENTER_STAGGER },
        delay: resolveEnterDelay(opts.delay),
        overwrite: true,
      },
    )
  }
  return gsap.to(chars, {
    opacity: 0,
    rotateX: -90,
    x: `-${ROTATE_SHIFT}`,
    transformOrigin: 'center top',
    duration: resolveDuration(opts.duration, 'durS'),
    ease: opts.ease ?? EASE.in,
    stagger: { amount: ROTATE_LEAVE_STAGGER },
    delay: opts.delay ?? 0,
    overwrite: true,
  })
}

export const revealCharsRotate = (el: HTMLElement, opts: RevealOptions): MotionAnimation => {
  if (!el.textContent?.trim()) return gsap.timeline()
  if (prefersReducedMotion()) return setInstantVisibility(el, opts.type)
  const { chars } = splitChars(el)
  if (opts.type === 'enter') gsap.set(el, { autoAlpha: 1 })
  return rotateChars(chars, opts)
}

const isScriptChar = (char: Element): boolean => !!char.closest(`.${SPLIT_CLASS.scriptText}`)

const enterChars = (el: HTMLElement, plain: Element[], script: Element[], opts: RevealOptions): gsap.core.Timeline => {
  const delay = resolveEnterDelay(opts.delay)
  const tl = gsap.timeline({ onStart: () => enablePointer(el) })
  gsap.set(el, { autoAlpha: 1 })
  if (plain.length) {
    tl.add(
      gsap.fromTo(
        plain,
        { opacity: 0, yPercent: 50, rotateY: 90 },
        {
          opacity: 1,
          yPercent: 0,
          rotateY: 0,
          duration: resolveDuration(opts.duration, 'durL'),
          ease: opts.ease ?? EASE.out,
          stagger: { amount: CHAR_ENTER_STAGGER },
          delay,
          overwrite: true,
        },
      ),
      0,
    )
  }
  if (script.length) tl.add(rotateChars(script, { ...opts, delay }), 0)
  return tl
}

const leaveChars = (el: HTMLElement, plain: Element[], script: Element[], opts: RevealOptions): gsap.core.Timeline => {
  const tl = gsap.timeline({ onStart: () => disablePointer(el) })
  if (plain.length) {
    tl.add(
      gsap.to(plain, {
        opacity: 0,
        yPercent: -50,
        rotateY: -90,
        duration: resolveDuration(opts.duration, 'durS'),
        ease: opts.ease ?? EASE.in,
        stagger: { amount: CHAR_LEAVE_STAGGER },
        delay: opts.delay ?? 0,
        overwrite: true,
      }),
      0,
    )
  }
  if (script.length) tl.add(rotateChars(script, opts), 0)
  return tl
}

export const revealChars = (el: HTMLElement, opts: RevealOptions): MotionAnimation => {
  if (!el.textContent?.trim()) return gsap.timeline()
  if (prefersReducedMotion()) return setInstantVisibility(el, opts.type)
  const { chars } = splitWordsChars(el)
  const script = chars.filter(isScriptChar)
  const plain = chars.filter((char) => !isScriptChar(char))
  return opts.type === 'enter' ? enterChars(el, plain, script, opts) : leaveChars(el, plain, script, opts)
}

export const revealScale = (target: gsap.TweenTarget, opts: RevealOptions): MotionAnimation => {
  if (prefersReducedMotion()) return setInstantVisibility(target, opts.type)
  if (opts.type === 'enter') {
    gsap.set(target, { visibility: 'inherit' })
    return gsap.fromTo(
      target,
      { opacity: 0, scale: SCALE_FROM, filter: BLUR_FROM },
      {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        duration: resolveDuration(opts.duration, 'durM'),
        ease: opts.ease ?? EASE.out,
        delay: resolveEnterDelay(opts.delay),
        stagger: STAGGER_STEP,
        overwrite: true,
        onStart: () => enablePointer(target),
        onComplete: () => gsap.set(target, { clearProps: 'transform,filter' }),
      },
    )
  }
  return gsap.to(target, {
    opacity: 0,
    scale: SCALE_FROM,
    filter: BLUR_FROM,
    duration: resolveDuration(opts.duration, 'durS'),
    ease: opts.ease ?? EASE.in,
    delay: opts.delay ?? 0,
    stagger: STAGGER_STEP * 0.5,
    overwrite: true,
    onStart: () => disablePointer(target),
  })
}

export const revealWipe = (target: gsap.TweenTarget, opts: RevealOptions): MotionAnimation => {
  gsap.set(target, { autoAlpha: 1 })
  if (opts.type === 'enter') {
    return gsap.fromTo(
      target,
      { clipPath: 'inset(0% 100% -1px 0%)' },
      {
        clipPath: 'inset(0% 0% -1px 0%)',
        duration: resolveDuration(opts.duration, 'durL'),
        ease: opts.ease ?? EASE.out,
        delay: resolveEnterDelay(opts.delay),
        stagger: STAGGER_STEP,
        overwrite: true,
        onComplete: () => gsap.set(target, { clearProps: 'clipPath' }),
      },
    )
  }
  return gsap.to(target, {
    clipPath: 'inset(0% 0% -1px 100%)',
    duration: resolveDuration(opts.duration, 'durS'),
    ease: opts.ease ?? EASE.in,
    delay: opts.delay ?? 0,
    stagger: STAGGER_STEP * 0.5,
    overwrite: true,
  })
}

const clipReveal = (wrapper: Element, inner: Element | null, opts: RevealOptions): gsap.core.Timeline => {
  const tl = gsap.timeline({
    defaults: { duration: resolveDuration(opts.duration, 'durL'), ease: opts.ease ?? EASE.inOut, overwrite: true },
  })
  if (opts.type === 'enter') {
    tl.delay(resolveEnterDelay(opts.delay)).fromTo(wrapper, { clipPath: CLIP_COLLAPSED }, { clipPath: CLIP_FULL })
    if (inner) tl.fromTo(inner, { scale: CLIP_IMAGE_SCALE }, { scale: 1 }, '<')
    return tl
  }
  tl.delay(opts.delay ?? 0).to(wrapper, { clipPath: CLIP_FULL })
  if (inner) tl.to(inner, { scale: CLIP_IMAGE_SCALE }, '<')
  return tl
}

export const revealImage = (el: HTMLElement, opts: RevealOptions): gsap.core.Timeline => {
  gsap.set(el, { autoAlpha: 1, clipPath: CLIP_COLLAPSED })
  return clipReveal(el, el.firstElementChild, opts)
}

export const revealSlide = (el: HTMLElement, opts: RevealOptions): gsap.core.Timeline => {
  const inner = el.querySelector(SLIDE_IMAGE_SELECTOR) ?? el.firstElementChild
  if (opts.type === 'enter') gsap.set(el, { autoAlpha: 1, zIndex: 3, clipPath: CLIP_COLLAPSED })
  else gsap.set(el, { zIndex: 1 })
  return clipReveal(el, inner, opts)
}

interface MaskedElement extends HTMLElement {
  motionMask?: HTMLElement
}

const wrapInMask = (el: MaskedElement): void => {
  if (el.motionMask) return
  const mask = document.createElement('div')
  mask.className = 'link-mask'
  mask.style.display = getComputedStyle(el).display.startsWith('inline') ? 'inline-block' : 'block'
  mask.style.overflow = 'visible clip'
  mask.style.verticalAlign = 'top'
  el.before(mask)
  mask.appendChild(el)
  el.motionMask = mask
  if (getComputedStyle(el).display === 'inline') {
    el.style.display = 'inline-block'
    el.style.verticalAlign = 'top'
  }
}

const addLinkTween = (tl: gsap.core.Timeline, el: HTMLElement, mode: LinkRevealMode, delay: number, opts: LinkRevealOptions): void => {
  if (mode === 'initial') {
    gsap.set(el, { yPercent: LINK_SHIFT })
    return
  }
  if (mode === 'reveal') {
    gsap.set(el, { autoAlpha: 1 })
    tl.fromTo(el, { yPercent: LINK_SHIFT }, { yPercent: 0, duration: opts.duration ?? MOTION.durL, delay, ease: EASE.out, overwrite: true }, 0)
    return
  }
  tl.to(el, { yPercent: -LINK_SHIFT, duration: opts.duration ?? MOTION.durS, delay, ease: EASE.in, overwrite: true }, 0)
}

export const revealLinks = (
  targets: HTMLElement[],
  mode: LinkRevealMode,
  delay?: number,
  opts: LinkRevealOptions = {},
): gsap.core.Timeline => {
  const tl = gsap.timeline()
  if (!targets.length) return tl
  if (prefersReducedMotion()) {
    gsap.set(targets, { autoAlpha: mode === 'hide' ? 0 : 1, yPercent: 0 })
    return tl
  }
  targets.forEach((el, index) => {
    wrapInMask(el)
    const offset = index * (opts.stagger ?? STAGGER_STEP)
    const itemDelay = mode === 'reveal' ? (delay ?? MOTION.durDelayReveal) + offset : (delay ?? 0) + (opts.stagger ? offset : 0)
    addLinkTween(tl, el, mode, itemDelay, opts)
  })
  return tl
}

export const revealRise = (targets: HTMLElement[], mode: 'reveal' | 'hide', delay?: number): MotionAnimation => {
  if (prefersReducedMotion()) {
    gsap.set(targets, { autoAlpha: mode === 'hide' ? 0 : 1, y: 0 })
    return gsap.timeline()
  }
  if (mode === 'reveal') {
    return gsap.fromTo(
      targets,
      { autoAlpha: 0, y: RISE_SHIFT },
      { autoAlpha: 1, y: 0, duration: MOTION.durL, delay: delay ?? MOTION.durDelayReveal, ease: EASE.out, stagger: STAGGER_STEP, overwrite: true },
    )
  }
  return gsap.to(targets, { autoAlpha: 0, duration: MOTION.durS, delay: delay ?? 0, ease: EASE.in, overwrite: true })
}
