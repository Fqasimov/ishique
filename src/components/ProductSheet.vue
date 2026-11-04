<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import StarGlyph from './StarGlyph.vue'
import { products, DIRECT_URL, type ProductId } from '../data/products'
import { useI18n } from '../i18n/useI18n'
import { useToast } from '../composables/useToast'

const props = defineProps<{ id: ProductId | null }>()
const emit = defineEmits<{ (e: 'close'): void }>()
const { m } = useI18n()
const { show } = useToast()

const product = computed(() => products.find((p) => p.id === props.id) ?? null)
const copy = computed(() => (product.value ? m.value.products[product.value.id] : null))
const active = ref(0)
const panel = ref<HTMLElement | null>(null)
const closeBtn = ref<HTMLButtonElement | null>(null)

watch(
  () => props.id,
  async (id) => {
    document.body.classList.toggle('is-locked', !!id)
    if (id) {
      active.value = 0
      await nextTick()
      closeBtn.value?.focus({ preventScroll: true })
    }
  },
)

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') emit('close')
  if (e.key !== 'Tab' || !panel.value) return
  // Keep focus inside the sheet while it is open
  const focusables = panel.value.querySelectorAll<HTMLElement>('button, a[href]')
  const first = focusables[0]
  const last = focusables[focusables.length - 1]
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first.focus()
  }
}

async function order() {
  if (!copy.value) return
  const text = `${m.value.sheet.orderGreeting} ${copy.value.name} (${copy.value.type})`
  try {
    await navigator.clipboard.writeText(text)
    show(m.value.sheet.copied)
  } catch {
    show(m.value.personalise.copyFailed, text)
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="sheet">
      <div v-if="product && copy" class="sheet" @keydown="onKey">
        <div class="sheet__scrim" @click="emit('close')" />
        <aside
          ref="panel"
          class="sheet__panel"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="`sheet-title-${product.id}`"
        >
          <button ref="closeBtn" type="button" class="sheet__close" @click="emit('close')">
            <span class="sr-only">{{ m.sheet.close }}</span>
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.4" fill="none" /></svg>
          </button>

          <div class="sheet__gallery">
            <div class="sheet__stage">
              <Transition name="swap">
                <img
                  :key="product.images[active].src"
                  class="sheet__img"
                  :src="product.images[active].src"
                  :alt="product.images[active].alt"
                />
              </Transition>
            </div>
            <div v-if="product.images.length > 1" class="sheet__thumbs">
              <button
                v-for="(im, i) in product.images"
                :key="im.src"
                type="button"
                class="sheet__thumb"
                :aria-pressed="active === i"
                @click="active = i"
              >
                <img :src="im.src" alt="" />
                <span class="sr-only">{{ m.sheet.photo }} {{ i + 1 }}</span>
              </button>
            </div>
          </div>

          <div class="sheet__body">
            <p class="eyebrow">{{ copy.type }}</p>
            <h2 :id="`sheet-title-${product.id}`" class="sheet__title">{{ copy.name }}</h2>
            <p class="sheet__desc">{{ copy.desc }}</p>
            <ul class="sheet__details">
              <li v-for="d in copy.details" :key="d"><StarGlyph class="sheet__bullet" />{{ d }}</li>
            </ul>
            <a :href="DIRECT_URL" target="_blank" rel="noopener" class="btn btn--gold sheet__cta" @click="order">
              {{ m.sheet.order }}
            </a>
            <p class="sheet__note">{{ m.sheet.note }}</p>
          </div>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.sheet {
  position: fixed;
  inset: 0;
  z-index: 80;
}

.sheet__scrim {
  position: absolute;
  inset: 0;
  background: rgb(24 16 10 / 0.42);
  -webkit-backdrop-filter: blur(3px);
  backdrop-filter: blur(3px);
}

.sheet__panel {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(600px, 100%);
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--wax);
  padding: calc(24px + env(safe-area-inset-top, 0px)) max(28px, env(safe-area-inset-right, 0px))
    calc(36px + env(safe-area-inset-bottom, 0px)) 28px;
  display: grid;
  align-content: start;
  gap: var(--s-6);
  box-shadow: -30px 0 80px -40px rgb(var(--shadow) / 0.5);
}

.sheet__close {
  position: sticky;
  top: 0;
  z-index: 2;
  justify-self: end;
  width: 44px;
  height: 44px;
  margin: -6px -10px -58px 0;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: color-mix(in srgb, var(--wax) 85%, transparent);
  color: var(--ink);
  transition: transform 160ms var(--ease-out);
}
.sheet__close svg {
  width: 20px;
  height: 20px;
}
.sheet__close:active {
  transform: scale(0.94);
}

.sheet__gallery {
  display: grid;
  gap: var(--s-3);
}

.sheet__stage {
  position: relative;
  aspect-ratio: 4 / 4.4;
  overflow: hidden;
  border-radius: var(--radius);
  background: var(--linen);
}

.sheet__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.sheet__thumbs {
  display: flex;
  gap: var(--s-3);
}

.sheet__thumb {
  width: 68px;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: var(--radius);
  opacity: 0.55;
  box-shadow: 0 0 0 1px transparent;
  transition:
    opacity 200ms ease,
    box-shadow 200ms ease;
}
.sheet__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.sheet__thumb[aria-pressed='true'] {
  opacity: 1;
  box-shadow: 0 0 0 1px var(--gold);
}

.sheet__body {
  display: grid;
  gap: var(--s-4);
  justify-items: start;
}

.sheet__title {
  font-size: var(--fs-2xl);
  font-weight: 300;
  line-height: var(--lh-display);
}

.sheet__desc {
  font-size: var(--fs-md);
  color: var(--ink-soft);
  max-width: 34rem;
}

.sheet__details {
  display: grid;
  gap: var(--s-3);
  margin: 4px 0 8px;
  padding: 0;
  list-style: none;
}

.sheet__details li {
  display: flex;
  align-items: baseline;
  gap: var(--s-3);
}

.sheet__bullet {
  font-size: 0.6rem;
  color: var(--gold);
  translate: 0 -1px;
}

.sheet__note {
  font-size: var(--fs-xs);
  color: var(--ink-soft);
}

/* Enter/exit: drawer slides, scrim fades. Exit is quicker than entry. */
.sheet-enter-active,
.sheet-leave-active {
  transition: opacity 400ms ease;
}
.sheet-enter-active .sheet__panel {
  transition: transform 560ms var(--ease-drawer);
}
.sheet-leave-active .sheet__panel {
  transition: transform 320ms var(--ease-in-out);
}
.sheet-enter-active .sheet__scrim,
.sheet-leave-active .sheet__scrim {
  transition: opacity 400ms ease;
}
.sheet-enter-from .sheet__scrim,
.sheet-leave-to .sheet__scrim {
  opacity: 0;
}
.sheet-enter-from .sheet__panel,
.sheet-leave-to .sheet__panel {
  transform: translateX(100%);
}

.swap-enter-active,
.swap-leave-active {
  transition:
    opacity 360ms ease,
    filter 360ms ease;
}
.swap-enter-from,
.swap-leave-to {
  opacity: 0;
  filter: blur(6px);
}

@media (max-width: 640px) {
  .sheet__panel {
    top: auto;
    max-height: calc(100% - 48px - env(safe-area-inset-top, 0px));
    width: 100%;
    border-radius: 16px 16px 0 0;
    padding: 20px max(18px, env(safe-area-inset-right, 0px)) calc(28px + env(safe-area-inset-bottom, 0px))
      max(18px, env(safe-area-inset-left, 0px));
  }
  .sheet-enter-from .sheet__panel,
  .sheet-leave-to .sheet__panel {
    transform: translateY(100%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .sheet-enter-from .sheet__panel,
  .sheet-leave-to .sheet__panel {
    transform: none;
    opacity: 0;
  }
}
</style>
