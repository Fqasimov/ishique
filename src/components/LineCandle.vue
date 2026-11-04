<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import BrandFlame from './BrandFlame.vue'
import { prefersReducedMotion } from '../composables/motion'

/**
 * A pillar candle drawn in a single gold line. When it scrolls into view the
 * outline draws itself, wax drips run down, and then the wick catches.
 */
const root = ref<HTMLElement | null>(null)
const state = ref<'idle' | 'drawing' | 'lit'>('idle')
let io: IntersectionObserver | null = null
let timer: ReturnType<typeof setTimeout> | undefined

onMounted(() => {
  if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
    state.value = 'lit'
    return
  }
  io = new IntersectionObserver(
    ([entry]) => {
      if (!entry?.isIntersecting) return
      state.value = 'drawing'
      timer = setTimeout(() => (state.value = 'lit'), 1700)
      io?.disconnect()
    },
    { threshold: 0.5 },
  )
  if (root.value) io.observe(root.value)
})

onBeforeUnmount(() => {
  io?.disconnect()
  clearTimeout(timer)
})
</script>

<template>
  <div ref="root" class="lc" :class="`lc--${state}`" aria-hidden="true">
    <BrandFlame class="lc__flame" :state="state === 'lit' ? 'ignite' : 'off'" />
    <svg class="lc__svg" viewBox="0 0 140 220" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round">
      <!-- wick -->
      <path class="lc__p" style="--len: 14; --d: 1250ms" d="M70 40 V28" />
      <!-- top ellipse -->
      <path class="lc__p" style="--len: 230; --d: 0ms" d="M30 48 C30 38 110 38 110 48 C110 58 30 58 30 48 Z" />
      <!-- sides and base -->
      <path class="lc__p" style="--len: 420; --d: 200ms" d="M30 48 V186 C30 200 110 200 110 186 V48" />
      <!-- drips -->
      <path class="lc__p" style="--len: 60; --d: 800ms" d="M44 55 V80 C44 86 52 86 52 80 V57" />
      <path class="lc__p" style="--len: 40; --d: 950ms" d="M88 56 V68 C88 73 95 73 95 68 V55" />
      <!-- plate -->
      <path class="lc__p" style="--len: 200; --d: 500ms" d="M8 204 C8 214 132 214 132 204" />
      <path class="lc__p" style="--len: 130; --d: 650ms" d="M8 204 H132" />
    </svg>
  </div>
</template>

<style scoped>
.lc {
  position: relative;
  width: 140px;
  color: var(--gold);
}

.lc__svg {
  display: block;
  width: 100%;
  overflow: visible;
}

.lc__p {
  stroke-dasharray: var(--len) var(--len);
  stroke-dashoffset: var(--len);
}

.lc--drawing .lc__p,
.lc--lit .lc__p {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 1100ms var(--ease-in-out);
  transition-delay: var(--d);
}

.lc__flame {
  position: absolute;
  left: 50%;
  top: -16px;
  translate: -50% 0;
  font-size: 34px;
  --flame-tip: #f1c27a;
  --flame-base: var(--gold);
}

@media (prefers-reduced-motion: reduce) {
  .lc__p {
    stroke-dashoffset: 0;
  }
}
</style>
