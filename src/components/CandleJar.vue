<script setup lang="ts">
import { computed } from 'vue'
import StarGlyph from './StarGlyph.vue'

/** An amber glass jar with a black screw lid and a paper label, drawn in CSS */
const props = defineProps<{ glyph: string; name: string; lines: readonly string[]; signKey: string; langKey: string }>()

const displayName = computed(() => props.name.trim().toLocaleUpperCase('az') || ' ')
const nameSize = computed(() => {
  const n = [...displayName.value].length
  return n > 11 ? 0.8 : n > 8 ? 0.95 : 1.12
})
</script>

<template>
  <div class="jar" aria-hidden="true">
    <div class="jar__lid" />
    <div class="jar__neck" />
    <div class="jar__glass">
      <div class="jar__label">
        <div class="jar__sign">
          <Transition name="glyph" mode="out-in">
            <span :key="signKey" class="jar__glyph">{{ glyph }}</span>
          </Transition>
          <StarGlyph class="jar__dot jar__dot--1" />
          <StarGlyph class="jar__dot jar__dot--2" />
          <StarGlyph class="jar__dot jar__dot--3" />
          <span class="jar__speck jar__speck--1" />
          <span class="jar__speck jar__speck--2" />
          <span class="jar__speck jar__speck--3" />
          <span class="jar__speck jar__speck--4" />
        </div>
        <p class="jar__name" :style="{ fontSize: `${nameSize}em` }">{{ displayName }}</p>
        <Transition name="lines" mode="out-in">
          <p :key="langKey" class="jar__lines">
            <span v-for="l in lines" :key="l">{{ l }}</span>
          </p>
        </Transition>
      </div>
    </div>
  </div>
</template>

<style scoped>
.jar {
  --w: min(320px, 72vw);
  position: relative;
  width: var(--w);
  font-size: calc(var(--w) / 16);
  filter: drop-shadow(0 2.2em 2.4em rgb(0 0 0 / 0.45));
}

.jar__lid {
  position: relative;
  z-index: 2;
  height: 2.5em;
  margin-inline: 0.55em;
  border-radius: 0.55em 0.55em 0.25em 0.25em;
  background:
    repeating-linear-gradient(90deg, rgb(255 255 255 / 0.05) 0 0.08em, transparent 0.08em 0.26em),
    linear-gradient(90deg, #0c0b0a 0%, #2a2826 16%, #141312 42%, #0a0a09 70%, #232120 90%, #0b0b0a 100%);
  box-shadow: inset 0 0.12em 0 rgb(255 255 255 / 0.12);
}

.jar__neck {
  height: 0.55em;
  margin-inline: 0.9em;
  background: linear-gradient(90deg, #1b0e06, #4a2a12 20%, #2a160a 60%, #1b0e06);
}

.jar__glass {
  position: relative;
  aspect-ratio: 1 / 0.98;
  border-radius: 1em 1em 1.5em 1.5em;
  background:
    linear-gradient(90deg, rgb(255 255 255 / 0) 6%, rgb(255 236 200 / 0.18) 11%, rgb(255 255 255 / 0) 17%),
    linear-gradient(90deg, rgb(255 255 255 / 0) 82%, rgb(255 236 200 / 0.08) 88%, rgb(255 255 255 / 0) 93%),
    radial-gradient(120% 90% at 50% 10%, #6b3b15 0%, #43220c 46%, #2a1407 80%, #1d0d04 100%);
  box-shadow:
    inset 0 -0.6em 1em rgb(0 0 0 / 0.45),
    inset 0 0.4em 0.6em rgb(255 210 150 / 0.1);
  display: grid;
  place-items: center;
}

.jar__label {
  width: 78%;
  height: 70%;
  margin-top: -0.2em;
  background: var(--label);
  color: var(--label-ink);
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 0.3em;
  padding: 0.6em 0.6em;
  text-align: center;
  box-shadow: 0 0 0 0.04em rgb(0 0 0 / 0.05);
}

.jar__sign {
  position: relative;
  width: 3.6em;
  height: 2.6em;
  display: grid;
  place-items: center;
}

.jar__glyph {
  font-family: var(--font-symbol);
  font-size: 2.2em;
  line-height: 1;
}

.jar__dot {
  position: absolute;
  color: var(--label-ink);
  animation: twinkle 3.2s ease-in-out infinite;
}
.jar__dot--1 {
  top: 0;
  left: 0.3em;
  font-size: 0.42em;
}
.jar__dot--2 {
  top: 0.2em;
  right: 0.1em;
  font-size: 0.32em;
  animation-delay: 1.1s;
}
.jar__dot--3 {
  bottom: 0.1em;
  left: 0.1em;
  font-size: 0.28em;
  animation-delay: 2s;
}

.jar__speck {
  position: absolute;
  width: 0.12em;
  height: 0.12em;
  border-radius: 50%;
  background: var(--label-ink);
}
.jar__speck--1 {
  top: 0.5em;
  left: 0.9em;
}
.jar__speck--2 {
  top: 1em;
  right: 0.5em;
}
.jar__speck--3 {
  bottom: 0.4em;
  right: 0.8em;
}
.jar__speck--4 {
  bottom: 0.8em;
  left: 0.6em;
}

.jar__name {
  font-family: var(--font-sans);
  font-weight: 600;
  letter-spacing: 0.04em;
  line-height: 1.1;
  max-width: 100%;
  overflow-wrap: anywhere;
  transition: font-size 240ms var(--ease-out);
}

.jar__lines {
  display: grid;
  gap: 0.06em;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.52em;
  line-height: 1.25;
}

@keyframes twinkle {
  0%,
  100% {
    opacity: 0.45;
    transform: scale(0.8);
  }
  50% {
    opacity: 1;
    transform: scale(1.1);
  }
}

.glyph-enter-active,
.glyph-leave-active {
  transition:
    opacity 200ms var(--ease-out),
    transform 260ms var(--ease-out),
    filter 200ms ease;
}
.glyph-enter-from {
  opacity: 0;
  transform: scale(0.9) translateY(0.1em);
  filter: blur(3px);
}
.glyph-leave-to {
  opacity: 0;
  transform: scale(1.06);
  filter: blur(3px);
}

.lines-enter-active,
.lines-leave-active {
  transition:
    opacity 220ms ease,
    filter 220ms ease;
}
.lines-enter-from,
.lines-leave-to {
  opacity: 0;
  filter: blur(2px);
}
</style>
