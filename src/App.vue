<script setup lang="ts">
import { nextTick, ref } from 'vue'
import IntroSplash from './components/IntroSplash.vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import MarqueeBand from './components/MarqueeBand.vue'
import CollectionsSection from './components/CollectionsSection.vue'
import ProductSheet from './components/ProductSheet.vue'
import PersonaliseSection from './components/PersonaliseSection.vue'
import UnboxingSection from './components/UnboxingSection.vue'
import GiftingSection from './components/GiftingSection.vue'
import AtelierSection from './components/AtelierSection.vue'
import GallerySection from './components/GallerySection.vue'
import SiteFooter from './components/SiteFooter.vue'
import ToastNote from './components/ToastNote.vue'
import type { ProductId } from './data/products'

const INTRO_KEY = 'ishique:intro-seen'

function introSeen() {
  try {
    return sessionStorage.getItem(INTRO_KEY) === '1'
  } catch {
    return false
  }
}

const showIntro = ref(!introSeen())
const ready = ref(!showIntro.value)

function onReveal() {
  ready.value = true
  try {
    sessionStorage.setItem(INTRO_KEY, '1')
  } catch {
    /* ignore */
  }
}

async function replayIntro() {
  window.scrollTo({ top: 0, behavior: 'auto' })
  ready.value = false
  await nextTick()
  showIntro.value = true
}

const openId = ref<ProductId | null>(null)
let returnFocus: HTMLElement | null = null

function openProduct(id: ProductId, el: HTMLElement) {
  returnFocus = el
  openId.value = id
}

async function closeProduct() {
  openId.value = null
  await nextTick()
  returnFocus?.focus({ preventScroll: true })
}
</script>

<template>
  <IntroSplash v-if="showIntro" @reveal="onReveal" @done="showIntro = false" />
  <SiteHeader :ready="ready" />
  <main>
    <HeroSection :ready="ready" />
    <MarqueeBand />
    <CollectionsSection @open="openProduct" />
    <UnboxingSection @open="openProduct" />
    <PersonaliseSection />
    <GiftingSection />
    <AtelierSection />
    <GallerySection />
  </main>
  <SiteFooter @replay="replayIntro" />
  <ProductSheet :id="openId" @close="closeProduct" />
  <ToastNote />
</template>
