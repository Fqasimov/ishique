<script setup lang="ts">
import { img, INSTAGRAM_URL } from '../data/products'
import { vReveal } from '../composables/motion'
import { useI18n } from '../i18n/useI18n'

const { m } = useI18n()

const tiles = [
  { src: img('cheese-board.jpg'), alt: 'Lit cheese candle on a wooden board beside dried hydrangeas', tall: true },
  { src: img('zodiac-flatlay.jpg'), alt: 'Zodiac jar candles from above' },
  { src: img('squirrels.jpg'), alt: 'Two squirrel candles on a book' },
  { src: img('lemons-box.jpg'), alt: 'Lemon candles in a gift box' },
  { src: img('zodiac-duo.jpg'), alt: 'Libra and Virgo jar candles with gift box' },
]
</script>

<template>
  <section class="section gallery" aria-labelledby="gallery-title">
    <div class="shell">
      <header class="gallery__head">
        <div class="gallery__intro" v-reveal>
          <p class="eyebrow">{{ m.gallery.eyebrow }}</p>
          <h2 id="gallery-title" class="gallery__title">@ishique.atelier</h2>
          <p class="lead">{{ m.gallery.lead }}</p>
        </div>
        <a :href="INSTAGRAM_URL" target="_blank" rel="noopener" class="btn btn--ghost" v-reveal="100">
          {{ m.gallery.cta }}
          <svg class="btn__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12L12 4M6 4h6v6" fill="none" stroke="currentColor" stroke-width="1.3" /></svg>
        </a>
      </header>

      <div class="gallery__grid">
        <a
          v-for="(t, i) in tiles"
          :key="t.src"
          v-reveal="i * 70"
          :href="INSTAGRAM_URL"
          target="_blank"
          rel="noopener"
          class="tile"
          :class="{ 'tile--tall': t.tall }"
        >
          <img :src="t.src" :alt="t.alt" loading="lazy" />
          <span class="tile__over" aria-hidden="true">
            <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.4" /><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.4" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" /></svg>
          </span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.gallery__head {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  justify-content: space-between;
  gap: var(--s-6);
  margin-bottom: var(--block);
}

.gallery__intro {
  display: grid;
  justify-items: start;
  gap: var(--stack);
}

.gallery__title {
  font-size: var(--fs-2xl);
  font-weight: 300;
  line-height: var(--lh-display);
  font-style: italic;
  overflow-wrap: anywhere;
}

.gallery__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-auto-rows: clamp(160px, 24vw, 330px);
  gap: var(--s-3);
}

.tile {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius);
  background: var(--linen);
}

.tile--tall {
  grid-row: span 2;
}

.tile img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 900ms var(--ease-out);
}

.tile__over {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: rgb(24 16 10 / 0.28);
  color: #fffaf1;
  opacity: 0;
  transition: opacity 300ms ease;
}

.tile__over svg {
  width: 30px;
  height: 30px;
  transform: scale(0.9);
  transition: transform 400ms var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .tile:hover img {
    transform: scale(1.05);
  }
  .tile:hover .tile__over {
    opacity: 1;
  }
  .tile:hover .tile__over svg {
    transform: none;
  }
}

.tile:focus-visible .tile__over {
  opacity: 1;
}

@media (max-width: 640px) {
  .gallery__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-rows: 44vw;
    gap: var(--s-2);
  }
}
</style>
