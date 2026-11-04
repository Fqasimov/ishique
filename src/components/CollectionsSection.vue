<script setup lang="ts">
import ProductCard from './ProductCard.vue'
import { products, type ProductId } from '../data/products'
import { vReveal } from '../composables/motion'
import { useI18n } from '../i18n/useI18n'

const emit = defineEmits<{ (e: 'open', id: ProductId, el: HTMLElement): void }>()
const { m } = useI18n()
</script>

<template>
  <section id="collections" class="section collections">
    <div class="shell">
      <header class="collections__head">
        <div class="collections__title" v-reveal>
          <p class="eyebrow">{{ m.collections.eyebrow }}</p>
          <h2>{{ m.collections.title }}</h2>
        </div>
        <p class="lead" v-reveal="120">{{ m.collections.lead }}</p>
      </header>

      <div class="collections__grid">
        <ProductCard
          v-for="(p, i) in products"
          :key="p.id"
          v-reveal="i * 90"
          :product="p"
          :class="`collections__item collections__item--${i}`"
          @open="(id, el) => emit('open', id, el)"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.collections__head {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
  align-items: end;
  gap: 32px 64px;
  margin-bottom: clamp(44px, 6vw, 80px);
}

.collections__title {
  display: grid;
  gap: 20px;
}

.collections__title h2 {
  font-size: var(--step-3);
  max-width: 20ch;
}

.collections__grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 48px 24px;
}

/* A gentle stagger so the row reads as a shelf, not a spreadsheet */
.collections__item--1,
.collections__item--3 {
  margin-top: 56px;
}

/* Tablet: three across, then two wider cards */
@media (max-width: 1100px) {
  .collections__grid {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
  .collections__item {
    grid-column: span 2;
  }
  .collections__item--3,
  .collections__item--4 {
    grid-column: span 3;
  }
  .collections__item--1,
  .collections__item--3 {
    margin-top: 0;
  }
  .collections__item--1 {
    margin-top: 40px;
  }
}

@media (max-width: 720px) {
  .collections__head {
    grid-template-columns: minmax(0, 1fr);
  }
}

/* Phone: the personalised jar leads full width, then a 2 × 2 shelf */
@media (max-width: 640px) {
  .collections__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 40px 14px;
  }
  .collections__item,
  .collections__item--3,
  .collections__item--4 {
    grid-column: span 1;
    margin-top: 0;
  }
  .collections__item--0 {
    grid-column: span 2;
  }
  .collections__item--0 :deep(.card__media) {
    aspect-ratio: 4 / 3 !important;
  }
  .collections__item--2,
  .collections__item--4 {
    margin-top: 36px;
  }
}

@media (max-width: 520px) {
  .collections__grid :deep(.card__name) {
    font-size: 1.35rem;
  }
  .collections__grid :deep(.card__badge) {
    top: 8px;
    left: 8px;
    padding: 5px 8px;
    font-size: 0.5625rem;
  }
}
</style>
