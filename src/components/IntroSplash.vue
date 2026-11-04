<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import BrandWordmark from './BrandWordmark.vue'
import { prefersReducedMotion } from '../composables/motion'
import { useI18n } from '../i18n/useI18n'

/**
 * Opening sequence:
 *   0.14s  ISHIQUE letters rise in, one by one
 *   0.9s   the divider draws out from the star
 *   1.4s   A WORLD OF SENSES fades up
 *   2.25s  a spark catches and the flame lights over the I
 *   3.7s   the curtain lifts and the page enters
 *
 * The sequence only starts once the page is really on screen: the tab is
 * visible, the splash intersects the viewport (this also covers apps that
 * preload the page in a hidden or off-screen frame) and the logo font is in.
 * If the page is hidden part-way through, it starts again when it returns.
 * With reduced motion it plays as a gentle fade with no movement.
 */
const emit = defineEmits<{ (e: 'reveal'): void; (e: 'done'): void }>()
const { m } = useI18n()

const root = ref<HTMLElement | null>(null)
const playing = ref(false)
const flame = ref<'off' | 'ignite'>('off')
const leaving = ref(false)
const reduced = ref(false)

let timers: ReturnType<typeof setTimeout>[] = []
let inView = false
let starting = false
let io: IntersectionObserver | null = null

const at = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms))
const clearTimers = () => {
  timers.forEach(clearTimeout)
  timers = []
}
const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => r()))
const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const onScreen = () => document.visibilityState === 'visible' && inView

async function fontsReady() {
  try {
    await Promise.race([
      Promise.all([document.fonts.load('500 1em "Cormorant Garamond"'), document.fonts.ready]),
      sleep(1500),
    ])
  } catch {
    /* fall through with whatever font is available */
  }
}

async function start() {
  if (playing.value || starting || leaving.value || !onScreen()) return
  starting = true
  await fontsReady()
  // two frames so the hidden first state is painted before animations begin
  await nextFrame()
  await nextFrame()
  starting = false
  if (!onScreen() || leaving.value) return
  playing.value = true
  at(reduced.value ? 1500 : 2250, () => (flame.value = 'ignite'))
  at(reduced.value ? 2800 : 3700, leave)
}

function reset() {
  clearTimers()
  playing.value = false
  flame.value = 'off'
}

function leave() {
  if (leaving.value) return
  clearTimers()
  leaving.value = true
  playing.value = true
  flame.value = 'ignite'
  emit('reveal')
  at(reduced.value ? 450 : 1000, () => emit('done'))
}

function onVisibility() {
  if (leaving.value) return
  if (document.visibilityState === 'hidden') reset()
  else start()
}

function onKey(e: KeyboardEvent) {
  if (['Escape', 'Enter', ' '].includes(e.key)) {
    e.preventDefault()
    leave()
  }
}

onMounted(() => {
  reduced.value = prefersReducedMotion()
  document.body.classList.add('is-locked')
  window.addEventListener('keydown', onKey)
  document.addEventListener('visibilitychange', onVisibility)
  if (typeof IntersectionObserver === 'undefined') {
    inView = true
    start()
    return
  }
  io = new IntersectionObserver(
    ([entry]) => {
      inView = !!entry?.isIntersecting
      if (inView) start()
    },
    { threshold: 0.6 },
  )
  if (root.value) io.observe(root.value)
})

onBeforeUnmount(() => {
  clearTimers()
  io?.disconnect()
  window.removeEventListener('keydown', onKey)
  document.removeEventListener('visibilitychange', onVisibility)
  document.body.classList.remove('is-locked')
})
</script>

<template>
  <div
    ref="root"
    class="intro"
    :class="{ 'is-leaving': leaving, 'is-playing': playing, 'is-reduced': reduced }"
    role="presentation"
    @click="leave"
  >
    <div class="intro__stage">
      <BrandWordmark class="intro__mark" intro :playing="playing" tagline :flame="flame" />
    </div>
    <button type="button" class="intro__skip" @click.stop="leave">
      {{ m.intro.skip }}
    </button>
  </div>
</template>

<style scoped>
.intro {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  background: var(--wax);
  cursor: default;
  clip-path: inset(0 0 0 0);
  transition: clip-path 1000ms var(--ease-in-out);
}

/* Warm vignette so the flame reads as light, not just colour */
.intro::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(60% 50% at 50% 46%, color-mix(in srgb, var(--flame) 9%, transparent), transparent 70%);
  pointer-events: none;
}

.intro__stage {
  transition:
    transform 1000ms var(--ease-in-out),
    opacity 700ms ease;
}

.intro__mark {
  font-size: clamp(54px, 13.5vw, 156px);
}

.intro.is-leaving {
  clip-path: inset(0 0 100% 0);
  pointer-events: none;
}

.intro.is-leaving .intro__stage {
  transform: translateY(-6vh) scale(0.94);
  opacity: 0;
}

.intro__skip {
  position: absolute;
  right: max(var(--s-5), env(safe-area-inset-right, 0px));
  bottom: calc(var(--s-5) + env(safe-area-inset-bottom, 0px));
  padding: var(--s-3) var(--s-4);
  font-size: var(--fs-xs);
  font-weight: 600;
  letter-spacing: var(--track-label);
  text-transform: uppercase;
  color: var(--ink-soft);
  opacity: 0;
  transition:
    color 200ms ease,
    opacity 600ms ease 800ms;
}

.intro.is-playing .intro__skip {
  opacity: 1;
}

@media (hover: hover) and (pointer: fine) {
  .intro__skip:hover {
    color: var(--gold-text);
  }
}

/* Reduced motion: same sequence, opacity only, and a fade instead of the curtain */
.intro.is-reduced {
  transition: opacity 450ms ease;
  clip-path: none;
}
.intro.is-reduced.is-leaving {
  clip-path: none;
  opacity: 0;
}
.intro.is-reduced.is-leaving .intro__stage {
  transform: none;
}
</style>
