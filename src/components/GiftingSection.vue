<script setup lang="ts">
import StarGlyph from './StarGlyph.vue'
import { img } from '../data/products'
import { vReveal } from '../composables/motion'
import { useI18n } from '../i18n/useI18n'

const { m } = useI18n()
</script>

<template>
  <section id="gifting" class="section gifting">
    <div class="gifting__grid shell">
      <div class="gifting__art" v-reveal>
        <div class="gifting__photo gifting__photo--main">
          <img
            :src="img('zodiac-gift-set.jpg')"
            alt="Amber zodiac candle in front of its cream Ishique gift box, with the branded gift bag behind"
            loading="lazy"
          />
        </div>
        <div class="gifting__photo gifting__photo--side">
          <img :src="img('lemons-box.jpg')" alt="Four lemon candles packed in a white gift box" loading="lazy" />
        </div>
      </div>

      <div class="gifting__copy">
        <div class="gifting__intro" v-reveal>
          <p class="eyebrow">{{ m.gifting.eyebrow }}</p>
          <h2 class="gifting__title">{{ m.gifting.title }}</h2>
          <p class="lead">{{ m.gifting.lead }}</p>
        </div>

        <ul class="gifting__points">
          <li v-for="(p, i) in m.gifting.points" :key="i" v-reveal="i * 90" class="gifting__point">
            <StarGlyph class="gifting__star" />
            <div>
              <h3 class="gifting__point-title">{{ p.title }}</h3>
              <p class="gifting__point-text">{{ p.text }}</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.gifting__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(48px, 7vw, 112px);
}

.gifting__art {
  position: relative;
  padding-bottom: 14%;
}

.gifting__photo {
  overflow: hidden;
  border-radius: var(--radius);
  background: var(--linen);
}

.gifting__photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.gifting__photo--main {
  width: 82%;
  aspect-ratio: 1;
}

.gifting__photo--side {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 38%;
  aspect-ratio: 4 / 5;
  box-shadow:
    0 0 0 10px var(--wax),
    0 30px 60px -28px rgb(var(--shadow) / 0.4);
}

.gifting__copy {
  display: grid;
  gap: 40px;
  min-width: 0;
}

.gifting__intro {
  display: grid;
  gap: 20px;
}

.gifting__title {
  font-size: var(--step-3);
  font-weight: 400;
}

.gifting__points {
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--parchment);
}

.gifting__point {
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr);
  gap: 18px;
  padding-block: 20px;
  border-bottom: 1px solid var(--parchment);
}

.gifting__star {
  font-size: 11px;
  margin-top: 9px;
  color: var(--gold);
}

.gifting__point-title {
  font-size: 1.45rem;
  font-weight: 500;
}

.gifting__point-text {
  margin-top: 2px;
  color: var(--ink-soft);
}

@media (max-width: 900px) {
  .gifting__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
