<script setup lang="ts">
import { computed } from 'vue'
import type { Product } from '../data/products'
import { useI18n } from '../i18n/useI18n'

const props = defineProps<{ product: Product }>()
const emit = defineEmits<{ (e: 'open', id: Product['id'], el: HTMLElement): void }>()
const { m } = useI18n()

const copy = computed(() => m.value.products[props.product.id])
const primary = computed(() => props.product.images[0])
const secondary = computed(() => props.product.images[1])
const badge = computed(() =>
  props.product.category === 'personalised' ? m.value.collections.filters.personalised : m.value.collections.madeToOrder,
)
</script>

<template>
  <article class="card">
    <button
      type="button"
      class="card__hit"
      :aria-label="`${copy.name}, ${m.collections.view}`"
      @click="emit('open', product.id, $event.currentTarget as HTMLElement)"
    >
      <div class="card__media" :style="{ aspectRatio: product.ratio }">
        <img class="card__img" :src="primary.src" :alt="primary.alt" loading="lazy" />
        <img v-if="secondary" class="card__img card__img--alt" :src="secondary.src" alt="" loading="lazy" />
        <span class="card__badge">{{ badge }}</span>
      </div>
      <div class="card__meta">
        <h3 class="card__name">{{ copy.name }}</h3>
        <p class="card__type">{{ copy.type }}</p>
        <span class="card__view">
          {{ m.collections.view }}
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.3" /></svg>
        </span>
      </div>
    </button>
  </article>
</template>

<style scoped>
.card {
  min-width: 0;
}

.card__hit {
  display: grid;
  gap: 18px;
  width: 100%;
  text-align: left;
}

.card__hit:focus-visible {
  outline-offset: 6px;
}

.card__media {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius);
  background: var(--linen);
  max-width: 100%;
}

.card__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition:
    transform 900ms var(--ease-out),
    opacity 600ms ease;
}

.card__img--alt {
  opacity: 0;
}

.card__badge {
  position: absolute;
  top: 14px;
  left: 14px;
  padding: 6px 11px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--wax) 88%, transparent);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink);
}

.card__meta {
  display: grid;
  gap: 4px;
}

.card__name {
  font-size: 1.75rem;
  font-weight: 500;
}

.card__type {
  font-size: 0.8125rem;
  letter-spacing: 0.08em;
  color: var(--ink-soft);
}

.card__view {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 10px;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--gold-text);
}

.card__view svg {
  width: 14px;
  height: 14px;
  transition: transform 240ms var(--ease-out);
}

.card__hit:active .card__media {
  transform: scale(0.99);
}
.card__media {
  transition: transform 160ms var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .card__hit:hover .card__img {
    transform: scale(1.04);
  }
  .card__hit:hover .card__img--alt {
    opacity: 1;
  }
  .card__hit:hover .card__view svg {
    transform: translateX(4px);
  }
}
</style>
