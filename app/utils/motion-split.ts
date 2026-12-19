import { SplitText } from 'gsap/SplitText'

export interface SplitHost extends HTMLElement {
  motionSplit?: SplitText
}

export const SPLIT_CLASS = {
  line: 'split-line',
  word: 'split-word',
  char: 'split-char',
  risen: 'is-risen',
  script: 'is-script',
  scriptText: 't-script',
} as const

const ARIA_NONE_SELECTOR = 'span, div, p'

const ariaMode = (el: HTMLElement): 'none' | 'auto' => (el.matches(ARIA_NONE_SELECTOR) ? 'none' : 'auto')

const markScriptLines = (split: SplitText): void => {
  split.lines.forEach((line) => {
    if (line.querySelector(`.${SPLIT_CLASS.scriptText}`)) line.parentElement?.classList.add(SPLIT_CLASS.script)
  })
}

export const splitLines = (el: SplitHost): SplitText => {
  if (el.motionSplit) return el.motionSplit
  const split = new SplitText(el, {
    type: el.textContent?.includes('-') ? 'words,lines' : 'lines',
    tag: 'span',
    linesClass: SPLIT_CLASS.line,
    wordsClass: SPLIT_CLASS.word,
    mask: 'lines',
    aria: ariaMode(el),
  })
  markScriptLines(split)
  el.motionSplit = split
  return split
}

export const splitChars = (el: SplitHost): SplitText => {
  el.motionSplit ??= new SplitText(el, {
    type: 'chars',
    tag: 'span',
    charsClass: SPLIT_CLASS.char,
    smartWrap: true,
    aria: ariaMode(el),
  })
  return el.motionSplit
}

export const splitWordsChars = (el: SplitHost): SplitText => {
  el.motionSplit ??= new SplitText(el, {
    type: 'words,chars',
    tag: 'span',
    wordsClass: SPLIT_CLASS.word,
    charsClass: SPLIT_CLASS.char,
    smartWrap: true,
    aria: ariaMode(el),
  })
  return el.motionSplit
}

export const revertSplit = (el: HTMLElement): void => {
  const host = el as SplitHost
  host.motionSplit?.revert()
  host.motionSplit = undefined
}

export const resetRisenLines = (): void => {
  document.querySelectorAll<HTMLElement>(`.${SPLIT_CLASS.risen}`).forEach((el) => {
    el.classList.remove(SPLIT_CLASS.risen)
    revertSplit(el)
  })
}
