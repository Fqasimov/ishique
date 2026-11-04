<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import BrandFlame from './BrandFlame.vue'
import StarGlyph from './StarGlyph.vue'
import { canHover, prefersReducedMotion, useScrollY } from '../composables/motion'
import { useI18n } from '../i18n/useI18n'
import { img } from '../data/products'

defineProps<{ ready: boolean }>()
const { m } = useI18n()
const scrollY = useScrollY()
const still = ref(false)

// Gentle depth: the two photographs drift at different rates
const back = computed(() => (still.value ? 0 : Math.min(scrollY.value, 900) * -0.05))
const front = computed(() => (still.value ? 0 : Math.min(scrollY.value, 900) * -0.13))

// A warm pool of candlelight that trails the pointer
const root = ref<HTMLElement | null>(null)
const glow = ref<HTMLElement | null>(null)
let raf = 0
let tx = 0.7
let ty = 0.4
let cx = tx
let cy = ty

function onMove(e: PointerEvent) {
  const r = root.value?.getBoundingClientRect()
  if (!r) return
  tx = (e.clientX - r.left) / r.width
  ty = (e.clientY - r.top) / r.height
  if (!raf) raf = requestAnimationFrame(tick)
}

function tick() {
  cx += (tx - cx) * 0.08
  cy += (ty - cy) * 0.08
  if (glow.value) glow.value.style.transform = `translate3d(calc(${cx * 100}vw - 50%), calc(${cy * 100}% - 50%), 0)`
  raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(tick) : 0
}

onMounted(() => {
  still.value = prefersReducedMotion()
  if (!still.value && canHover()) root.value?.addEventListener('pointermove', onMove, { passive: true })
})
onBeforeUnmount(() => {
  root.value?.removeEventListener('pointermove', onMove)
  cancelAnimationFrame(raf)
})
</script>

<template>
  <section id="top" ref="root" class="hero" :class="{ 'is-ready': ready }">
    <div ref="glow" class="hero__glow" aria-hidden="true" />

    <div class="hero__grid shell">
      <div class="hero__copy">
        <p class="eyebrow hero__in" style="--d: 0">{{ m.hero.eyebrow }}</p>

        <h1 class="hero__title">
          <span class="hero__line"><span class="hero__in" style="--d: 1">{{ m.hero.title1 }}</span></span>
          <span class="hero__line"><em class="hero__in" style="--d: 2">{{ m.hero.title2 }}</em></span>
        </h1>

        <p class="lead hero__lead hero__in" style="--d: 3">{{ m.hero.lead }}</p>

        <div class="hero__ctas hero__in" style="--d: 4">
          <a href="#personalise" class="btn">
            {{ m.hero.ctaPrimary }}
            <svg class="btn__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.3" /></svg>
          </a>
          <a href="#collections" class="btn btn--ghost">{{ m.hero.ctaSecondary }}</a>
        </div>

        <ul class="hero__tags hero__in" style="--d: 5" aria-label="candles, decor, mood">
          <li>candles</li>
          <li aria-hidden="true"><StarGlyph /></li>
          <li>decor</li>
          <li aria-hidden="true"><StarGlyph /></li>
          <li>mood</li>
        </ul>
      </div>

      <div class="hero__art" aria-hidden="false">
        <figure class="hero__photo hero__photo--back" :style="{ translate: `0 ${back}px` }">
          <div class="hero__frame">
            <img
              :src="img('cheese-grapes.jpg')"
              alt="Two lit cheese-wedge candles on an olive-wood board in late sun, a hand lifting a bunch of red grapes"
              width="833"
              height="1100"
              fetchpriority="high"
            />
          </div>
          <figcaption class="hero__caption">
            <BrandFlame class="hero__caption-flame" :glow="false" />
            {{ m.hero.caption }}
          </figcaption>
        </figure>

        <figure class="hero__photo hero__photo--front" :style="{ translate: `0 ${front}px` }">
          <div class="hero__frame">
            <img
              :src="img('lemons-basket.jpg')"
              alt="Lemon-shaped candles with knotted cotton wicks and green leaves, nestled in tissue paper"
              width="827"
              height="1100"
            />
          </div>
        </figure>

        <StarGlyph class="hero__spark hero__spark--a" />
        <StarGlyph class="hero__spark hero__spark--b" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  padding-block: calc(120px + env(safe-area-inset-top, 0px)) clamp(64px, 8vw, 112px);
  isolation: isolate;
}

.hero__glow {
  position: absolute;
  top: 0;
  left: 0;
  z-index: -1;
  width: 900px;
  height: 900px;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--flame) 16%, transparent), transparent 62%);
  transform: translate3d(calc(70vw - 50%), calc(40% - 50%), 0);
  pointer-events: none;
  opacity: 0;
  transition: opacity 1600ms ease 400ms;
}

.hero.is-ready .hero__glow {
  opacity: 1;
}

.hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.02fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(40px, 6vw, 96px);
}

.hero__copy {
  display: grid;
  justify-items: start;
  gap: 28px;
  min-width: 0;
}

.hero__title {
  display: grid;
  font-size: var(--step-4);
  font-weight: 400;
  line-height: 0.98;
  letter-spacing: -0.02em;
}

.hero__line {
  display: block;
  overflow: hidden;
  padding-bottom: 0.08em;
  margin-bottom: -0.08em;
}

.hero__line > * {
  display: inline-block;
}

.hero__title em {
  color: var(--gold-text);
  font-weight: 400;
  padding-right: 0.06em;
}

.hero__lead {
  max-width: 30rem;
}

.hero__ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 4px;
}

.hero__tags {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 18px 0 0;
  padding: 0;
  list-style: none;
  font-family: var(--font-display);
  font-style: italic;
  font-size: 1.25rem;
  color: var(--ink-soft);
}

.hero__tags svg {
  font-size: 0.55rem;
  color: var(--gold);
}

/* Art */
.hero__art {
  position: relative;
  min-height: clamp(460px, 48vw, 660px);
}

.hero__photo {
  position: absolute;
  margin: 0;
}

.hero__photo--back {
  top: 0;
  right: 0;
  width: 76%;
}

.hero__photo--front {
  left: 0;
  bottom: 4%;
  width: 42%;
  z-index: 2;
}

.hero__frame {
  overflow: hidden;
  border-radius: var(--radius);
  background: var(--linen);
  aspect-ratio: 833 / 1100;
}

.hero__photo--front .hero__frame {
  box-shadow:
    0 0 0 10px var(--wax),
    0 30px 60px -24px rgb(var(--shadow) / 0.35);
}

.hero__frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero__caption {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 14px;
  font-size: 0.75rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--ink-soft);
}

.hero__caption-flame {
  font-size: 14px;
}

.hero__spark {
  position: absolute;
  color: var(--gold);
  animation: twinkle 3.6s ease-in-out infinite;
}
.hero__spark--a {
  top: 8%;
  left: 14%;
  font-size: 14px;
}
.hero__spark--b {
  bottom: 0;
  right: 30%;
  font-size: 9px;
  animation-delay: 1.4s;
}

@keyframes twinkle {
  0%,
  100% {
    opacity: 0.25;
    transform: scale(0.7) rotate(0deg);
  }
  50% {
    opacity: 1;
    transform: scale(1) rotate(45deg);
  }
}

/* ---------- Entrance (after the intro lifts) ---------- */
.hero__in {
  opacity: 0;
  transform: translateY(24px);
  transition:
    opacity 900ms var(--ease-out),
    transform 1100ms var(--ease-out);
  transition-delay: calc(120ms + var(--d) * 90ms);
}

.hero__line .hero__in {
  opacity: 1;
  transform: translateY(105%);
}

.hero.is-ready .hero__in {
  opacity: 1;
  transform: none;
}

.hero__frame {
  clip-path: inset(100% 0 0 0);
  transition: clip-path 1300ms var(--ease-in-out);
}
.hero__frame img {
  transform: scale(1.12);
  transition: transform 1800ms var(--ease-out);
}
.hero__photo--front .hero__frame {
  transition-delay: 260ms;
}
.hero__photo--front .hero__frame img {
  transition-delay: 260ms;
}
.hero.is-ready .hero__frame {
  clip-path: inset(0 0 0 0);
}
.hero.is-ready .hero__frame img {
  transform: none;
}

.hero__caption {
  opacity: 0;
  transition: opacity 800ms ease 1100ms;
}
.hero.is-ready .hero__caption {
  opacity: 1;
}

@media (max-width: 860px) {
  .hero {
    padding-top: calc(104px + env(safe-area-inset-top, 0px));
  }
  .hero__grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .hero__art {
    min-height: 0;
    aspect-ratio: 1 / 1.08;
    max-width: 560px;
    width: 100%;
    margin-inline: auto;
  }
  .hero__photo--back {
    width: 74%;
  }
  .hero__photo--front {
    width: 44%;
    bottom: 0;
  }
  .hero__caption {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero__in,
  .hero__line .hero__in {
    transform: none;
  }
  .hero__frame {
    clip-path: none;
  }
  .hero__frame img {
    transform: none;
  }
}
</style>
