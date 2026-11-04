<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import BrandWordmark from './BrandWordmark.vue'
import { img, type ProductId } from '../data/products'
import { prefersReducedMotion } from '../composables/motion'
import { useI18n } from '../i18n/useI18n'

/**
 * Scroll-scrubbed unboxing, built as a small CSS 3D scene:
 *   0.06–0.36  the lid swings back on its hinge
 *   0.18–0.46  tissue paper lifts
 *   0.36–0.88  three lemon candles (cut from the atelier's own photo) rise out
 *   0.84–1.00  caption and button settle in
 * Every vertical plane faces the camera, so depth sorting stays clean.
 */
const emit = defineEmits<{ (e: 'open', id: ProductId, el: HTMLElement): void }>()
const { m } = useI18n()

const section = ref<HTMLElement | null>(null)
const scene = ref<HTMLElement | null>(null)
const p = ref(0)
const u = ref(1)
const still = ref(false)

// Box size in px at scale 1
const W = 360
const H = 200
const D = 300
const LEMON_W = 168
const LEMON_H = Math.round((LEMON_W * 298) / 320)

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const seg = (v: number, a: number, b: number) => clamp((v - a) / (b - a))
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

interface LemonPlan {
  key: string
  start: number
  from: { x: number; z: number; rot: number; s: number }
  to: { x: number; y: number; z: number; rot: number; s: number }
  flip: boolean
  depth: number // 0 = front, 1 = far (softer, dimmer)
}

const plans: LemonPlan[] = [
  { key: 'back-left', start: 0.36, flip: true, depth: 1, from: { x: 0.3, z: -0.66, rot: -10, s: 0.86 }, to: { x: 0.02, y: -150, z: 10, rot: -24, s: 0.88 } },
  { key: 'back-right', start: 0.45, flip: false, depth: 0.8, from: { x: 0.7, z: -0.7, rot: 12, s: 0.84 }, to: { x: 0.98, y: -175, z: 24, rot: 18, s: 0.84 } },
  { key: 'front', start: 0.54, flip: false, depth: 0, from: { x: 0.5, z: -0.34, rot: -4, s: 1 }, to: { x: 0.5, y: -250, z: 70, rot: -8, s: 1.16 } },
]

const lidAngle = computed(() => 90 + 110 * easeInOut(seg(p.value, 0.06, 0.36)))
const lidLight = computed(() => {
  // the underside turns towards the light as it opens
  const a = lidAngle.value
  return a < 150 ? 1 - (a - 90) / 400 : 0.85 + (a - 150) / 600
})
const tissue = computed(() => easeOut(seg(p.value, 0.18, 0.46)))
const lemonsVisible = computed(() => (still.value ? 1 : seg(lidAngle.value, 160, 186)))
const caption = computed(() => easeOut(seg(p.value, 0.84, 0.98)))
const settled = computed(() => p.value > 0.9)

function lemonState(plan: LemonPlan) {
  const t = seg(p.value, plan.start, plan.start + 0.32)
  const h = LEMON_H * plan.from.s
  const y0 = H - 8 - h
  const yMid = -h - 34
  const ty = easeInOut(seg(t, 0, 0.55))
  const tz = easeOut(seg(t, 0.45, 1))
  let y = lerp(y0, yMid, ty)
  if (t > 0.45) y = lerp(lerp(y0, yMid, easeInOut(0.818)), plan.to.y, tz)
  const x = lerp(plan.from.x, plan.to.x, tz) * W - LEMON_W / 2
  const z = lerp(plan.from.z * D, plan.to.z, tz)
  const rot = lerp(plan.from.rot, plan.to.rot, ease(t))
  const s = lerp(plan.from.s, plan.to.s, tz)
  return { x, y, z, rot, s, t, tz }
}
const ease = (t: number) => easeInOut(t)

const lemons = computed(() =>
  plans.map((plan) => {
    const st = lemonState(plan)
    const k = u.value
    return {
      key: plan.key,
      flip: plan.flip,
      depth: plan.depth,
      style: {
        transform: `translate3d(${st.x * k}px, ${st.y * k}px, ${st.z * k}px) rotate(${st.rot}deg) scale(${st.s})`,
        opacity: String(lemonsVisible.value),
      },
      tone: `brightness(${1.06 - plan.depth * 0.05}) saturate(${1.06 - plan.depth * 0.06})`,
      shadow: {
        transform: `translate3d(${(st.x + LEMON_W / 2) * k}px, ${(H + 1) * k}px, ${(st.z + 30) * k}px) rotateX(90deg) translate(-50%, -50%) scale(${0.6 + st.tz * 0.5})`,
        opacity: String(st.tz * (0.5 - plan.depth * 0.15)),
      },
    }
  }),
)

const px = (v: number) => `${v * u.value}px`
const lidStyle = computed(() => ({
  width: px(W + 10),
  height: px(D + 6),
  transform: `translate3d(${-5 * u.value}px, 0, ${(-D - 2) * u.value}px) rotateX(${lidAngle.value}deg)`,
}))

let raf = 0
function measure() {
  raf = 0
  const el = section.value
  if (!el) return
  if (still.value) {
    p.value = 1
  } else {
    const r = el.getBoundingClientRect()
    const travel = r.height - window.innerHeight
    p.value = clamp(-r.top / Math.max(1, travel))
  }
  const sw = scene.value?.clientWidth ?? 640
  u.value = clamp(sw / 620, 0.56, 1.1)
}
const onScroll = () => {
  if (!raf) raf = requestAnimationFrame(measure)
}

onMounted(() => {
  still.value = prefersReducedMotion()
  measure()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  cancelAnimationFrame(raf)
})
</script>

<template>
  <section ref="section" class="ub" :class="{ 'ub--still': still }" aria-labelledby="ub-title">
    <div class="ub__sticky">
      <div class="ub__grid shell">
        <div class="ub__copy">
          <p class="eyebrow">{{ m.unboxing.eyebrow }}</p>
          <h2 id="ub-title" class="ub__title">{{ m.unboxing.title }}</h2>
          <p class="lead">{{ m.unboxing.lead }}</p>
          <div class="ub__end" :style="{ opacity: still ? 1 : 0.35 + caption * 0.65 }">
            <button type="button" class="btn" @click="emit('open', 'lemon', $event.currentTarget as HTMLElement)">
              {{ m.unboxing.cta }}
              <svg class="btn__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.3" /></svg>
            </button>
          </div>
          <div class="ub__progress" aria-hidden="true">
            <span class="ub__bar"><span :style="{ transform: `scaleX(${p})` }" /></span>
            <span class="ub__hint" :style="{ opacity: 1 - seg(p, 0.02, 0.12) }">{{ m.unboxing.hint }}</span>
          </div>
        </div>

        <div ref="scene" class="ub__scene" aria-hidden="true" :style="{ '--u': u }">
          <div class="ub__light" />
          <div class="ub__world" :style="{ width: px(W), height: px(H), marginLeft: px(-W / 2) }">
            <!-- ground contact shadow -->
            <div class="ub__ground" :style="{ width: px(W * 1.9), height: px(D * 1.5), transform: `translate3d(${-W * 0.45 * u}px, ${(H + 1) * u}px, ${(-D * 1.15) * u}px) rotateX(90deg)` }" />
            <div
              v-for="l in lemons"
              :key="`s-${l.key}`"
              class="ub__lshadow"
              :style="{ width: px(150), height: px(60), ...l.shadow }"
            />

            <!-- box interior -->
            <div class="ub__face ub__back" :style="{ width: px(W), height: px(H), transform: `translateZ(${-D * u}px)` }" />
            <div class="ub__face ub__side" :style="{ width: px(D), height: px(H), transform: `rotateY(90deg)` }" />
            <div class="ub__face ub__side ub__side--r" :style="{ width: px(D), height: px(H), transform: `translateX(${W * u}px) rotateY(90deg)` }" />
            <div class="ub__face ub__floor" :style="{ width: px(W), height: px(D), transform: `translate3d(0, ${H * u}px, ${-D * u}px) rotateX(90deg)` }" />

            <!-- tissue paper -->
            <div
              class="ub__tissue"
              :style="{ width: px(W * 0.62), height: px(H * 0.9), transform: `translate3d(${W * 0.06 * u}px, ${(H * 0.16 - tissue * 70) * u}px, ${-D * 0.86 * u}px) rotate(${-7 * tissue}deg)` }"
            />
            <div
              class="ub__tissue ub__tissue--b"
              :style="{ width: px(W * 0.6), height: px(H * 0.9), transform: `translate3d(${W * 0.36 * u}px, ${(H * 0.2 - tissue * 58) * u}px, ${-D * 0.8 * u}px) rotate(${6 * tissue}deg)` }"
            />

            <!-- box front with the gold mark -->
            <div class="ub__face ub__front" :style="{ width: px(W), height: px(H), transform: `translateZ(0.5px)` }">
              <BrandWordmark class="ub__mark" tagline :glow="false" flame="still" />
            </div>

            <!-- hinged lid with its tuck flap -->
            <div class="ub__lid" :style="lidStyle">
              <div class="ub__lid-face" :style="{ filter: `brightness(${lidLight})` }" />
              <div class="ub__flap" :style="{ height: px(34), filter: `brightness(${lidLight * 0.97})` }" />
            </div>
          </div>

          <!-- Lemons get their own layer, always painted above the box. A copy of the
               box front hides them while they are still inside, so no 3D depth sorting
               between the two layers is needed. -->
          <div
            class="ub__world ub__world--lemons"
            :style="{ width: px(W), height: px(H), marginLeft: px(-W / 2) }"
          >
            <!-- the lemons -->
            <div
              v-for="l in lemons"
              :key="l.key"
              class="ub__lemon"
              :class="{ 'is-settled': settled, [`ub__lemon--${l.key}`]: true }"
              :style="{ width: px(LEMON_W), height: px(LEMON_H), ...l.style }"
            >
              <img :src="img('cutouts/lemon.webp')" alt="" :class="{ 'is-flipped': l.flip }" :style="{ '--tone': l.tone }" draggable="false" />
            </div>

            <!-- box front with the gold mark -->
            <div class="ub__face ub__front ub__front--occluder" :style="{ width: px(W), height: px(H), transform: `translateZ(0.5px)` }">
              <BrandWordmark class="ub__mark" tagline :glow="false" flame="still" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ub {
  position: relative;
  height: 280vh;
  height: 280svh;
}

.ub--still {
  height: auto;
}

.ub__sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  height: 100svh;
  display: grid;
  align-items: center;
  overflow: hidden;
}

.ub--still .ub__sticky {
  position: relative;
  height: auto;
  padding-block: 120px;
}

.ub__grid {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  align-items: center;
  gap: clamp(24px, 5vw, 80px);
}

.ub__copy {
  display: grid;
  gap: 22px;
  justify-items: start;
  min-width: 0;
}

.ub__title {
  font-size: var(--step-4);
  font-weight: 400;
  font-style: italic;
}

.ub__end {
  margin-top: 6px;
  transition: opacity 200ms linear;
}

.ub__progress {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 18px;
}

.ub__bar {
  position: relative;
  width: 96px;
  height: 1px;
  background: var(--parchment);
  overflow: hidden;
}

.ub__bar span {
  position: absolute;
  inset: 0;
  background: var(--gold);
  transform-origin: left;
}

.ub__hint {
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--ink-soft);
}

/* ---------- 3D scene ---------- */
.ub__scene {
  position: relative;
  height: min(78vh, calc(var(--u) * 640px));
  min-height: 360px;
  perspective: calc(var(--u) * 1300px);
  perspective-origin: 46% -30%;
}

.ub__light {
  position: absolute;
  left: 50%;
  top: 30%;
  width: 120%;
  aspect-ratio: 1;
  translate: -50% -50%;
  border-radius: 50%;
  background: radial-gradient(circle, rgb(255 248 234 / 0.9), rgb(255 248 234 / 0) 60%);
  pointer-events: none;
}

.ub__world {
  position: absolute;
  left: 50%;
  bottom: 14%;
  transform-style: preserve-3d;
}

.ub__world--lemons {
  pointer-events: none;
}

.ub__world > * {
  position: absolute;
  left: 0;
  top: 0;
  transform-origin: 0 0;
}

.ub__face {
  backface-visibility: visible;
}

.ub__front {
  display: grid;
  place-items: center;
  background: linear-gradient(180deg, #f8f2e8 0%, #efe5d6 100%);
  box-shadow:
    inset 0 0 0 1px rgb(90 60 30 / 0.06),
    inset 0 -18px 30px -20px rgb(90 60 30 / 0.12);
}

.ub__mark {
  font-size: calc(var(--u) * 46px);
  margin-top: calc(var(--u) * -6px);
}

.ub__back {
  background: linear-gradient(180deg, #e4d7c3 0%, #d3c2a9 100%);
}

.ub__side {
  background: linear-gradient(180deg, #ddcfb9, #cdbb9f);
}

.ub__floor {
  background: radial-gradient(80% 80% at 50% 40%, #d9cab3, #c3b092);
}

.ub__ground {
  border-radius: 50%;
  background: radial-gradient(closest-side, rgb(70 45 20 / 0.32), rgb(70 45 20 / 0.12) 55%, transparent);
  filter: blur(6px);
}

.ub__lshadow {
  border-radius: 50%;
  background: radial-gradient(closest-side, rgb(70 45 20 / 0.5), transparent);
  filter: blur(8px);
}

.ub__tissue {
  background:
    radial-gradient(60% 40% at 30% 30%, rgb(255 255 255 / 0.9), transparent 70%),
    linear-gradient(160deg, #fffdf8, #ece4d6);
  clip-path: polygon(0 18%, 12% 8%, 22% 14%, 36% 2%, 50% 10%, 63% 0, 76% 9%, 88% 4%, 100% 14%, 100% 100%, 0 100%);
  opacity: 0.96;
  transform-origin: 50% 100% !important;
}

.ub__tissue--b {
  clip-path: polygon(0 10%, 14% 2%, 27% 12%, 40% 4%, 54% 14%, 68% 3%, 82% 11%, 100% 6%, 100% 100%, 0 100%);
  background:
    radial-gradient(50% 40% at 70% 25%, rgb(255 255 255 / 0.85), transparent 70%),
    linear-gradient(200deg, #fffaf2, #e7ddcd);
}

.ub__lemon {
  transform-origin: 50% 50% !important;
  will-change: transform;
}

.ub__lemon img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  user-select: none;
  filter: var(--tone, none) drop-shadow(0 calc(var(--u) * 10px) calc(var(--u) * 14px) rgb(60 40 15 / 0.22));
}

.ub__lemon img.is-flipped {
  transform: scaleX(-1);
}

.ub__lemon.is-settled img {
  animation: bob 4.2s ease-in-out infinite;
}
.ub__lemon.is-settled img.is-flipped {
  animation-name: bob-flipped;
}
.ub__lemon--back-right.is-settled img {
  animation-duration: 5.1s;
  animation-delay: -1.3s;
}
.ub__lemon--front.is-settled img {
  animation-duration: 4.6s;
  animation-delay: -2.4s;
}

@keyframes bob {
  0%,
  100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(calc(var(--u) * -9px)) rotate(1.5deg);
  }
}
@keyframes bob-flipped {
  0%,
  100% {
    transform: scaleX(-1) translateY(0) rotate(0deg);
  }
  50% {
    transform: scaleX(-1) translateY(calc(var(--u) * -9px)) rotate(-1.5deg);
  }
}

.ub__lid {
  transform-style: preserve-3d;
}

.ub__lid-face {
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, #fbf6ee 0%, #f3ebdf 100%);
  box-shadow: inset 0 0 0 1px rgb(90 60 30 / 0.07);
}

.ub__flap {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  transform-origin: 50% 0;
  transform: rotateX(-90deg);
  background: linear-gradient(180deg, #f3ebdf, #ebe0cf);
  box-shadow: inset 0 0 0 1px rgb(90 60 30 / 0.07);
}

@media (max-width: 860px) {
  .ub__grid {
    grid-template-columns: minmax(0, 1fr);
    align-content: center;
    gap: 8px;
  }
  .ub__copy {
    gap: 14px;
  }
  .ub__title {
    font-size: var(--step-3);
  }
  .ub__copy .lead {
    font-size: 0.9375rem;
  }
  .ub__scene {
    height: 54vh;
    height: 54svh;
    min-height: 320px;
  }
  .ub__progress {
    display: none;
  }
}
</style>
