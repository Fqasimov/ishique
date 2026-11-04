<script setup lang="ts">
import BrandFlame from './BrandFlame.vue'
import StarGlyph from './StarGlyph.vue'

withDefaults(
  defineProps<{
    flame?: 'off' | 'ignite' | 'lit' | 'still'
    tagline?: boolean
    /** Holds the letter → divider → tagline entrance in its hidden first state */
    intro?: boolean
    /** Starts the entrance */
    playing?: boolean
    glow?: boolean
  }>(),
  { flame: 'lit', tagline: false, intro: false, playing: false, glow: true },
)

const letters = ['S', 'H', 'I', 'Q', 'U', 'E']
const tag = 'A WORLD OF SENSES'.split('')
</script>

<template>
  <span class="wm" :class="{ 'wm--intro': intro, 'is-playing': playing, 'wm--tag': tagline }" role="img" aria-label="Ishique, a world of senses">
    <span class="wm__word" aria-hidden="true">
      <span class="wm__l wm__i" style="--i: 0">
        <BrandFlame class="wm__flame" :state="flame" :glow="glow" />I
      </span>
      <span v-for="(l, i) in letters" :key="i" class="wm__l" :style="{ '--i': i + 1 }">{{ l }}</span>
    </span>
    <template v-if="tagline">
      <span class="wm__rule" aria-hidden="true">
        <span class="wm__line wm__line--l" />
        <StarGlyph class="wm__star" />
        <span class="wm__line wm__line--r" />
      </span>
      <span class="wm__tagline" aria-hidden="true">
        <span v-for="(c, i) in tag" :key="i" class="wm__t" :style="{ '--i': i }">{{ c === ' ' ? ' ' : c }}</span>
      </span>
    </template>
  </span>
</template>

<style scoped>
.wm {
  display: inline-grid;
  justify-items: center;
  color: var(--gold);
  line-height: 1;
}

.wm__word {
  display: inline-flex;
  font-family: var(--font-logo);
  font-weight: 500;
  letter-spacing: 0.075em;
  margin-right: -0.075em; /* cancel the trailing tracking so it centres optically */
  padding-top: 0.42em; /* room for the flame */
}

.wm__l {
  display: inline-block;
}

.wm__i {
  position: relative;
}

.wm__flame {
  position: absolute;
  left: 50%;
  /* offsets are in the flame's own em (0.36 of the wordmark) */
  bottom: 2.42em;
  translate: calc(-50% - 0.1em) 0;
  font-size: 0.36em;
  --flame-tip: color-mix(in srgb, var(--gold) 80%, #e8c27f);
  --flame-base: var(--gold);
}

.wm__rule {
  display: flex;
  align-items: center;
  gap: 0.22em;
  width: 100%;
  margin-top: 0.14em;
  font-size: 0.24em;
}

.wm__line {
  flex: 1;
  height: max(1px, 0.04em);
  background: currentColor;
  opacity: 0.85;
}

.wm__star {
  font-size: 0.95em;
}

.wm__tagline {
  display: inline-flex;
  margin-top: 0.5em;
  font-family: var(--font-sans);
  font-weight: 400;
  font-size: 0.135em;
  letter-spacing: 0.52em;
  margin-right: -0.52em;
  white-space: nowrap;
}

/* ---------- Intro choreography ----------
   .wm--intro holds the hidden first state; .is-playing starts it. */
.wm--intro .wm__l,
.wm--intro .wm__star,
.wm--intro .wm__t {
  opacity: 0;
}
.wm--intro .wm__line {
  transform: scaleX(0);
}
.wm--intro .wm__line--l {
  transform-origin: 100% 50%;
}
.wm--intro .wm__line--r {
  transform-origin: 0% 50%;
}

.wm--intro.is-playing .wm__l {
  animation: letter-in 1100ms var(--ease-out) forwards;
  animation-delay: calc(140ms + var(--i) * 85ms);
}
.wm--intro.is-playing .wm__line {
  animation: line-in 1000ms var(--ease-in-out) 980ms forwards;
}
.wm--intro.is-playing .wm__star {
  animation: star-in 900ms var(--ease-out) 900ms forwards;
}
.wm--intro.is-playing .wm__t {
  animation: tag-in 800ms var(--ease-out) forwards;
  animation-delay: calc(1380ms + var(--i) * 30ms);
}

@keyframes letter-in {
  from {
    opacity: 0;
    transform: translateY(0.14em);
    filter: blur(0.06em);
  }
  to {
    opacity: 1;
    transform: none;
    filter: blur(0);
  }
}

@keyframes line-in {
  to {
    transform: scaleX(1);
  }
}

@keyframes star-in {
  from {
    opacity: 0;
    transform: scale(0.4) rotate(-90deg);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes tag-in {
  from {
    opacity: 0;
    transform: translateY(0.5em);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes fade-in {
  to {
    opacity: 1;
  }
}

/* Reduced motion: keep the sequence, drop the movement */
@media (prefers-reduced-motion: reduce) {
  .wm--intro .wm__line {
    transform: none;
    opacity: 0;
  }
  .wm--intro.is-playing .wm__l {
    animation: fade-in 700ms ease forwards;
    animation-delay: calc(100ms + var(--i) * 70ms);
  }
  .wm--intro.is-playing .wm__line,
  .wm--intro.is-playing .wm__star {
    animation: fade-in 700ms ease 700ms forwards;
  }
  .wm--intro.is-playing .wm__t {
    animation: fade-in 700ms ease 1000ms forwards;
  }
}
</style>
