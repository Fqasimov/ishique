<script setup lang="ts">
import StarGlyph from './StarGlyph.vue'
import { useI18n } from '../i18n/useI18n'

const { m } = useI18n()
</script>

<template>
  <div class="marquee" :aria-label="m.marquee.join(', ')" role="note">
    <div class="marquee__track" aria-hidden="true">
      <template v-for="copy in 2" :key="copy">
        <span v-for="(w, i) in m.marquee" :key="`${copy}-${i}`" class="marquee__item">
          {{ w }}
          <StarGlyph class="marquee__star" />
        </span>
      </template>
    </div>
  </div>
</template>

<style scoped>
.marquee {
  overflow: hidden;
  border-block: 1px solid var(--parchment);
  padding-block: var(--s-5);
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
}

.marquee__track {
  display: flex;
  width: max-content;
  animation: scroll 46s linear infinite;
}

@media (hover: hover) and (pointer: fine) {
  .marquee:hover .marquee__track {
    animation-play-state: paused;
  }
}

.marquee__item {
  display: inline-flex;
  align-items: center;
  gap: var(--s-6);
  padding-right: var(--s-6);
  font-family: var(--font-display);
  font-style: italic;
  font-size: var(--fs-xl);
  line-height: 1;
  color: var(--ink);
  white-space: nowrap;
}

.marquee__star {
  font-size: 0.42em;
  color: var(--gold);
}

@keyframes scroll {
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee__track {
    animation: none;
  }
}
</style>
