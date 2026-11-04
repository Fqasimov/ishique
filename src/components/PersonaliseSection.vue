<script setup lang="ts">
import { computed, ref } from 'vue'
import CandleJar from './CandleJar.vue'
import { zodiac, affirmations, languageNames, type ZodiacId } from '../data/zodiac'
import { locales, type Locale } from '../i18n/messages'
import { useI18n } from '../i18n/useI18n'
import { useOrder } from '../composables/useOrder'
import { vReveal } from '../composables/motion'

const { m, locale } = useI18n()
const { copyAndNotify, DIRECT_URL } = useOrder()

const name = ref('Kəmalə')
const signId = ref<ZodiacId>('libra')
const lineLang = ref<Locale>('az')

const sign = computed(() => zodiac.find((z) => z.id === signId.value) ?? zodiac[0])
const lines = computed(() => affirmations[lineLang.value])
const signButtons = ref<HTMLButtonElement[]>([])

function onSignKey(e: KeyboardEvent, i: number) {
  const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
  if (!step) return
  e.preventDefault()
  const next = (i + step + zodiac.length) % zodiac.length
  signId.value = zodiac[next].id
  signButtons.value[next]?.focus()
}

const orderText = computed(() =>
  [
    m.value.personalise.orderGreeting,
    `${m.value.personalise.orderName}: ${name.value.trim() || '—'}`,
    `${m.value.personalise.orderSign}: ${sign.value.name[locale.value]} (${sign.value.dates})`,
    `${m.value.personalise.orderLang}: ${languageNames[lineLang.value]}`,
  ].join('\n'),
)

function order() {
  copyAndNotify(orderText.value)
}
</script>

<template>
  <section id="personalise" class="perso">
    <div class="perso__inner shell section">
      <div class="perso__stage" v-reveal>
        <div class="perso__halo" aria-hidden="true" />
        <CandleJar :glyph="sign.glyph" :name="name" :lines="lines" :sign-key="sign.id" :lang-key="lineLang" />
        <p class="perso__caption">
          {{ m.personalise.preview }} · {{ sign.name[locale] }} {{ sign.dates }}
        </p>
      </div>

      <div class="perso__panel">
        <div class="perso__intro" v-reveal>
          <p class="eyebrow perso__eyebrow">{{ m.personalise.eyebrow }}</p>
          <h2 class="perso__title">{{ m.personalise.title }}</h2>
          <p class="perso__lead">{{ m.personalise.lead }}</p>
        </div>

        <form class="perso__form" v-reveal="120" @submit.prevent="order">
          <div class="field">
            <div class="field__top">
              <label for="perso-name" class="field__label">{{ m.personalise.nameLabel }}</label>
              <span class="field__hint">{{ [...name].length }}/16 · {{ m.personalise.nameHint }}</span>
            </div>
            <input
              id="perso-name"
              v-model="name"
              class="field__input"
              type="text"
              maxlength="16"
              autocomplete="off"
              spellcheck="false"
            />
          </div>

          <fieldset class="field">
            <legend class="field__label">{{ m.personalise.signLabel }}</legend>
            <div class="signs" role="radiogroup" :aria-label="m.personalise.signLabel">
              <button
                v-for="(z, i) in zodiac"
                :key="z.id"
                ref="signButtons"
                type="button"
                role="radio"
                class="sign"
                :aria-checked="z.id === signId"
                :tabindex="z.id === signId ? 0 : -1"
                :title="`${z.name[locale]} · ${z.dates}`"
                @click="signId = z.id"
                @keydown="onSignKey($event, i)"
              >
                <span class="sign__glyph" aria-hidden="true">{{ z.glyph }}</span>
                <span class="sign__name">{{ z.name[locale] }}</span>
              </button>
            </div>
          </fieldset>

          <fieldset class="field">
            <legend class="field__label">{{ m.personalise.langLabel }}</legend>
            <div class="seg" role="radiogroup" :aria-label="m.personalise.langLabel">
              <button
                v-for="l in locales"
                :key="l.id"
                type="button"
                role="radio"
                class="seg__opt"
                :aria-checked="lineLang === l.id"
                :lang="l.id"
                @click="lineLang = l.id"
              >
                {{ languageNames[l.id] }}
              </button>
            </div>
          </fieldset>

          <a :href="DIRECT_URL" target="_blank" rel="noopener" class="btn btn--gold perso__cta" @click="order">
            {{ m.personalise.order }}
            <svg class="btn__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.3" /></svg>
          </a>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.perso {
  /* The one dark band: amber glass by candlelight */
  --ink: var(--amber-ink);
  --ink-soft: var(--amber-soft);
  --parchment: color-mix(in srgb, var(--amber-ink) 16%, transparent);
  --gold-text: #dcb57c;
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(70% 80% at 22% 50%, var(--amber-2), transparent 70%),
    var(--amber);
  color: var(--ink);
}

.perso__inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  align-items: center;
  gap: var(--col-gap);
}

.perso__stage {
  position: relative;
  display: grid;
  justify-items: center;
  gap: var(--s-5);
  padding-top: 40px;
}

.perso__halo {
  position: absolute;
  top: -10%;
  left: 50%;
  width: 640px;
  height: 640px;
  translate: -50% 0;
  border-radius: 50%;
  background: radial-gradient(circle, rgb(243 180 92 / 0.22), rgb(243 180 92 / 0.06) 40%, transparent 66%);
  animation: breathe 5s ease-in-out infinite;
  pointer-events: none;
}

.perso__caption {
  position: relative;
  font-size: var(--fs-xs);
  letter-spacing: var(--track-label);
  text-transform: uppercase;
  color: var(--ink-soft);
  font-variant-numeric: tabular-nums;
  text-align: center;
}

.perso__panel {
  display: grid;
  gap: var(--block);
  min-width: 0;
}

.perso__intro {
  display: grid;
  justify-items: start;
  gap: var(--stack);
}

.perso__title {
  font-size: var(--fs-2xl);
  font-weight: 300;
  line-height: var(--lh-display);
}

.perso__lead {
  color: var(--ink-soft);
  font-size: var(--fs-md);
  line-height: var(--lh-body);
  max-width: 32rem;
}

.perso__form {
  display: grid;
  gap: var(--s-6);
}

.field {
  display: grid;
  gap: var(--s-3);
  margin: 0;
  padding: 0;
  border: 0;
  min-width: 0;
}

.field__top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--s-3);
  flex-wrap: wrap;
}

.field__label {
  padding: 0;
  font-size: var(--fs-xs);
  font-weight: 600;
  letter-spacing: var(--track-label);
  text-transform: uppercase;
  color: var(--ink-soft);
}

fieldset.field > .field__label {
  margin-bottom: var(--s-3);
}

.field__hint {
  font-size: var(--fs-xs);
  color: var(--ink-soft);
  opacity: 0.8;
  font-variant-numeric: tabular-nums;
}

.field__input {
  width: 100%;
  min-width: 0;
  padding: 6px 0 12px;
  border: 0;
  border-bottom: 1px solid var(--parchment);
  border-radius: 0;
  background: transparent;
  font-family: var(--font-display);
  font-size: var(--fs-xl);
  line-height: 1.1;
  color: var(--ink);
  transition: border-color 200ms ease;
}

.field__input:focus {
  outline: none;
  border-bottom-color: var(--gold-text);
}

.signs {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: var(--s-2);
}

.sign {
  display: grid;
  justify-items: center;
  gap: var(--s-1);
  padding: 12px 4px 10px;
  border-radius: 10px;
  box-shadow: inset 0 0 0 1px var(--parchment);
  color: var(--ink-soft);
  transition:
    background-color 200ms ease,
    color 200ms ease,
    box-shadow 200ms ease,
    transform 160ms var(--ease-out);
}

.sign:active {
  transform: scale(0.96);
}

.sign[aria-checked='true'] {
  background: var(--amber-ink);
  color: var(--amber);
  box-shadow: none;
}

@media (hover: hover) and (pointer: fine) {
  .sign[aria-checked='false']:hover {
    color: var(--ink);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--amber-ink) 40%, transparent);
  }
}

.sign__glyph {
  font-family: var(--font-symbol);
  font-size: var(--fs-lg);
  line-height: 1;
}

.sign__name {
  font-size: var(--fs-xs);
  letter-spacing: 0.04em;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.seg {
  display: flex;
  flex-wrap: wrap;
  gap: var(--s-2);
}

.seg__opt {
  min-height: 40px;
  padding: 0 16px;
  border-radius: 999px;
  font-size: var(--fs-sm);
  color: var(--ink-soft);
  box-shadow: inset 0 0 0 1px var(--parchment);
  transition:
    background-color 200ms ease,
    color 200ms ease,
    transform 160ms var(--ease-out);
}
.seg__opt:active {
  transform: scale(0.97);
}
.seg__opt[aria-checked='true'] {
  background: var(--amber-ink);
  color: var(--amber);
  box-shadow: none;
}

.perso__cta {
  justify-self: start;
  margin-top: var(--s-2);
  white-space: normal;
  text-align: center;
}

@keyframes breathe {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.8;
    transform: scale(0.96);
  }
}

@media (max-width: 900px) {
  .perso__inner {
    grid-template-columns: minmax(0, 1fr);
  }
  /* Let the preview sit between the intro and the form on small screens */
  .perso__panel {
    display: contents;
  }
  .perso__intro {
    order: 1;
  }
  .perso__stage {
    order: 2;
    padding-top: 0;
  }
  .perso__form {
    order: 3;
  }
}

@media (max-width: 520px) {
  .signs {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  .field__input {
    font-size: var(--fs-xl);
  }
  .perso__cta {
    justify-self: stretch;
  }
}
</style>
