import { onBeforeUnmount, onMounted, ref, type Directive } from 'vue'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const canHover = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

/**
 * v-reveal / v-reveal="120"
 * Fades and lifts an element in the first time it scrolls into view.
 * Elements already on screen at load are left alone, so the first frame is complete.
 */
let observer: IntersectionObserver | null = null

function getObserver() {
  if (observer) return observer
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-revealed')
        observer?.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  )
  return observer
}

export const vReveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    if (typeof IntersectionObserver === 'undefined') return
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.92) return
    if (binding.value) el.style.setProperty('--reveal-delay', `${binding.value}ms`)
    el.classList.add('reveal')
    getObserver().observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}

/** Reactive window scroll position, updated at most once per frame */
const scrollY = ref(0)
let listeners = 0
let frame = 0
const onScroll = () => {
  if (frame) return
  frame = requestAnimationFrame(() => {
    frame = 0
    scrollY.value = window.scrollY
  })
}

export function useScrollY() {
  onMounted(() => {
    if (listeners++ === 0) {
      scrollY.value = window.scrollY
      window.addEventListener('scroll', onScroll, { passive: true })
    }
  })
  onBeforeUnmount(() => {
    if (--listeners === 0) window.removeEventListener('scroll', onScroll)
  })
  return scrollY
}
