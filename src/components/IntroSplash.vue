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
 */
const emit = defineEmits<{ (e: 'reveal'): void; (e: 'done'): void }>()
const { m } = useI18n()

const flame = ref<'off' | 'ignite'>('off')
const leaving = ref(false)
const timers: ReturnType<typeof setTimeout>[] = []
const at = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms))

function leave() {
  if (leaving.value) return
  leaving.value = true
  flame.value = 'ignite'
  emit('reveal')
  at(prefersReducedMotion() ? 300 : 1000, () => emit('done'))
}

function onKey(e: KeyboardEvent) {
  if (['Escape', 'Enter', ' '].includes(e.key)) {
    e.preventDefault()
    leave()
  }
}

onMounted(() => {
  document.body.classList.add('is-locked')
  window.addEventListener('keydown', onKey)
  if (prefersReducedMotion()) {
    flame.value = 'ignite'
    at(1400, leave)
    return
  }
  at(2250, () => (flame.value = 'ignite'))
  at(3700, leave)
})

onBeforeUnmount(() => {
  timers.forEach(clearTimeout)
  window.removeEventListener('keydown', onKey)
  document.body.classList.remove('is-locked')
})
</script>

<template>
  <div class="intro" :class="{ 'is-leaving': leaving }" role="presentation" @click="leave">
    <div class="intro__stage">
      <BrandWordmark class="intro__mark" intro tagline :flame="flame" />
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
  background: radial-gradient(
    60% 50% at 50% 46%,
    color-mix(in srgb, var(--flame) 9%, transparent),
    transparent 70%
  );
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
  right: max(20px, env(safe-area-inset-right, 0px));
  bottom: calc(20px + env(safe-area-inset-bottom, 0px));
  padding: 10px 14px;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--ink-soft);
  opacity: 0;
  animation: skip-in 600ms ease 800ms forwards;
  transition: color 200ms ease;
}

@media (hover: hover) and (pointer: fine) {
  .intro__skip:hover {
    color: var(--gold-text);
  }
}

@keyframes skip-in {
  to {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .intro {
    transition: opacity 300ms ease;
    clip-path: none;
  }
  .intro.is-leaving {
    clip-path: none;
    opacity: 0;
  }
  .intro.is-leaving .intro__stage {
    transform: none;
  }
}
</style>
