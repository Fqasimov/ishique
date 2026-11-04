<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import BrandWordmark from './BrandWordmark.vue'
import LangSwitch from './LangSwitch.vue'
import { useScrollY } from '../composables/motion'
import { useI18n } from '../i18n/useI18n'
import { DIRECT_URL } from '../data/products'

defineProps<{ ready: boolean }>()
const { m } = useI18n()
const scrollY = useScrollY()

const menuOpen = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)

// Hide while scrolling down, return on the slightest scroll up
const hidden = ref(false)
let last = 0
watch(scrollY, (y) => {
  if (menuOpen.value) return
  const delta = y - last
  if (y < 160) hidden.value = false
  else if (delta > 6) hidden.value = true
  else if (delta < -6) hidden.value = false
  last = y
})

const solid = computed(() => scrollY.value > 24 || menuOpen.value)

const links = computed(() => [
  { href: '#collections', label: m.value.nav.collections },
  { href: '#personalise', label: m.value.nav.personalise },
  { href: '#gifting', label: m.value.nav.gifting },
  { href: '#atelier', label: m.value.nav.atelier },
])

watch(menuOpen, async (open) => {
  document.body.classList.toggle('is-locked', open)
  if (!open) {
    await nextTick()
    menuButton.value?.focus({ preventScroll: true })
  }
})

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') menuOpen.value = false
}
</script>

<template>
  <header
    class="header"
    :class="{ 'is-solid': solid, 'is-hidden': hidden && !menuOpen, 'is-ready': ready, 'is-open': menuOpen }"
    @keydown="onKey"
  >
    <div class="header__bar shell">
      <a href="#top" class="header__brand" aria-label="Ishique, back to top" @click="menuOpen = false">
        <BrandWordmark class="header__mark" :glow="false" />
      </a>

      <nav class="header__nav" aria-label="Primary">
        <a v-for="l in links" :key="l.href" :href="l.href" class="header__link">{{ l.label }}</a>
      </nav>

      <div class="header__actions">
        <LangSwitch class="header__lang" />
        <a :href="DIRECT_URL" target="_blank" rel="noopener" class="btn header__cta">{{ m.nav.order }}</a>
        <button
          ref="menuButton"
          type="button"
          class="header__burger"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          @click="menuOpen = !menuOpen"
        >
          <span class="sr-only">{{ menuOpen ? m.nav.close : m.nav.menu }}</span>
          <span class="burger" aria-hidden="true"><span /><span /></span>
        </button>
      </div>
    </div>

    <Transition name="menu">
      <div v-if="menuOpen" id="mobile-menu" class="menu">
        <nav class="menu__nav shell" aria-label="Mobile">
          <a
            v-for="(l, i) in links"
            :key="l.href"
            :href="l.href"
            class="menu__link"
            :style="{ '--i': i }"
            @click="menuOpen = false"
          >
            {{ l.label }}
          </a>
        </nav>
        <div class="menu__foot shell" :style="{ '--i': links.length }">
          <LangSwitch />
          <a :href="DIRECT_URL" target="_blank" rel="noopener" class="btn btn--gold">{{ m.nav.order }}</a>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.header {
  position: fixed;
  top: env(safe-area-inset-top, 0px);
  left: 0;
  right: 0;
  z-index: 50;
  opacity: 0;
  transform: translateY(-12px);
  transition:
    transform 500ms var(--ease-out),
    opacity 500ms var(--ease-out);
}

.header.is-ready {
  opacity: 1;
  transform: none;
}

.header.is-ready.is-hidden {
  transform: translateY(-110%);
}

.header__bar {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--s-5);
  height: 76px;
}

.header::before {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: 76px;
  z-index: -1;
  background: color-mix(in srgb, var(--wax) 82%, transparent);
  -webkit-backdrop-filter: blur(14px) saturate(1.2);
  backdrop-filter: blur(14px) saturate(1.2);
  box-shadow: 0 1px 0 color-mix(in srgb, var(--parchment) 80%, transparent);
  opacity: 0;
  transition: opacity 300ms ease;
}

.header.is-solid::before {
  opacity: 1;
}

.header__brand {
  display: inline-flex;
  text-decoration: none;
  margin-right: auto;
}

.header__mark {
  font-size: 30px;
}

.header__nav {
  display: flex;
  gap: var(--s-6);
}

.header__link {
  position: relative;
  font-size: var(--fs-xs);
  font-weight: 600;
  letter-spacing: var(--track-label);
  text-transform: uppercase;
  text-decoration: none;
  color: var(--ink);
  padding-block: 6px;
}

.header__link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--gold);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 320ms var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .header__link:hover::after {
    transform: scaleX(1);
    transform-origin: left;
  }
}

.header__actions {
  display: flex;
  align-items: center;
  gap: var(--s-4);
  margin-left: 12px;
}

.header__cta {
  min-height: 42px;
  padding: 0 20px;
  font-size: var(--fs-xs);
}

.header__burger {
  display: none;
  width: 44px;
  height: 44px;
  margin-right: -10px;
  align-items: center;
  justify-content: center;
}

.burger {
  position: relative;
  width: 22px;
  height: 10px;
}

.burger span {
  position: absolute;
  left: 0;
  right: 0;
  height: 1.5px;
  background: var(--ink);
  border-radius: 2px;
  transition: transform 300ms var(--ease-out);
}

.burger span:first-child {
  top: 0;
}
.burger span:last-child {
  bottom: 0;
}

.is-open .burger span:first-child {
  transform: translateY(4.25px) rotate(45deg);
}
.is-open .burger span:last-child {
  transform: translateY(-4.25px) rotate(-45deg);
}

/* Mobile menu */
.menu {
  position: fixed;
  inset: 76px 0 0;
  top: calc(76px + env(safe-area-inset-top, 0px));
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-block: 32px calc(28px + env(safe-area-inset-bottom, 0px));
  background: var(--wax);
  overflow-y: auto;
}

.menu__nav {
  display: grid;
  gap: var(--s-2);
}

.menu__link {
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 9vw, 3rem);
  line-height: 1.2;
  text-decoration: none;
  color: var(--ink);
}

.menu__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--s-4);
  padding-top: 32px;
}

.menu-enter-active,
.menu-leave-active {
  transition: opacity 300ms ease;
}
.menu-enter-active .menu__link,
.menu-enter-active .menu__foot {
  transition:
    opacity 500ms var(--ease-out),
    transform 500ms var(--ease-out);
  transition-delay: calc(60ms + var(--i) * 50ms);
}
.menu-enter-from,
.menu-leave-to {
  opacity: 0;
}
.menu-enter-from .menu__link,
.menu-enter-from .menu__foot {
  opacity: 0;
  transform: translateY(14px);
}

@media (max-width: 980px) {
  .header__nav,
  .header__cta,
  .header__lang {
    display: none;
  }
  .header__burger {
    display: inline-flex;
  }
  .header__bar,
  .header::before {
    height: 68px;
  }
  .menu {
    top: calc(68px + env(safe-area-inset-top, 0px));
  }
  .header__mark {
    font-size: 26px;
  }
}

@media (max-width: 980px) and (min-width: 560px) {
  .header__lang {
    display: inline-flex;
  }
}
</style>
