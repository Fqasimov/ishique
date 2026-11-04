<script setup lang="ts">
import LineCandle from './LineCandle.vue'
import { vReveal } from '../composables/motion'
import { useI18n } from '../i18n/useI18n'

const { m } = useI18n()
</script>

<template>
  <section id="atelier" class="section atelier">
    <div class="shell">
      <div class="atelier__top">
        <div class="atelier__head" v-reveal>
          <p class="eyebrow">{{ m.atelier.eyebrow }}</p>
          <h2 class="atelier__title">{{ m.atelier.title }}</h2>
          <dl class="entry">
            <dt class="entry__word">işıq</dt>
            <dd class="entry__ipa">/iˈʃɯɡ/</dd>
            <dd class="entry__pos">{{ m.atelier.pos }}</dd>
            <dd class="entry__def">{{ m.atelier.def }}</dd>
          </dl>
        </div>
        <div class="atelier__story">
          <p v-for="(p, i) in m.atelier.story" :key="i" v-reveal="i * 100" :class="{ 'atelier__first': i === 0 }">
            {{ p }}
          </p>
        </div>
      </div>

      <div class="atelier__process">
        <div class="atelier__figure" v-reveal>
          <LineCandle />
        </div>
        <div class="atelier__steps-wrap">
          <h3 class="atelier__sub" v-reveal>{{ m.atelier.processTitle }}</h3>
          <ol class="steps">
            <li v-for="(s, i) in m.atelier.steps" :key="i" v-reveal="i * 110" class="step">
              <span class="step__num">{{ String(i + 1).padStart(2, '0') }}</span>
              <h4 class="step__title">{{ s.title }}</h4>
              <p class="step__text">{{ s.text }}</p>
            </li>
          </ol>
        </div>
      </div>

      <div class="care" v-reveal>
        <h3 class="atelier__sub">{{ m.atelier.careTitle }}</h3>
        <ul class="care__list">
          <li v-for="(c, i) in m.atelier.care" :key="i">{{ c }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.atelier {
  background: var(--linen);
}

.atelier__top {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 40px clamp(48px, 7vw, 112px);
  align-items: start;
}

.atelier__head {
  display: grid;
  gap: 22px;
  justify-items: start;
}

.atelier__title {
  font-size: var(--step-4);
  font-weight: 400;
  font-style: italic;
  color: var(--ink);
}

.entry {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 14px;
  margin: 6px 0 0;
  padding: 14px 0 0;
  border-top: 1px solid var(--parchment);
  font-size: 0.9375rem;
  color: var(--ink-soft);
}

.entry dd {
  margin: 0;
}

.entry__word {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--ink);
}

.entry__ipa {
  font-family: var(--font-display);
  font-size: 1.1rem;
}

.entry__pos {
  font-style: italic;
  font-family: var(--font-display);
  font-size: 1.1rem;
  color: var(--gold-text);
}

.entry__def {
  flex-basis: 100%;
}

.atelier__story {
  display: grid;
  gap: 20px;
  padding-top: 10px;
  font-size: 1.0625rem;
  line-height: 1.75;
  color: var(--ink-soft);
  max-width: 34rem;
}

.atelier__first {
  font-family: var(--font-display);
  font-size: 1.6rem;
  line-height: 1.4;
  color: var(--ink);
}

.atelier__process {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 40px clamp(32px, 6vw, 96px);
  align-items: end;
  margin-top: clamp(72px, 10vw, 128px);
}

.atelier__figure {
  display: grid;
  justify-items: center;
  padding-top: 40px;
}

.atelier__sub {
  font-family: var(--font-sans);
  font-size: 0.8125rem;
  font-weight: 500;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--gold-text);
  margin-bottom: 26px;
}

.steps {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.step {
  display: grid;
  align-content: start;
  gap: 10px;
  padding-top: 20px;
  border-top: 1px solid var(--ink);
}

.step__num {
  font-family: var(--font-display);
  font-size: 1rem;
  font-style: italic;
  color: var(--gold-text);
  font-variant-numeric: tabular-nums;
}

.step__title {
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 500;
  line-height: 1;
  margin: 0;
}

.step__text {
  color: var(--ink-soft);
}

.care {
  margin-top: clamp(64px, 8vw, 104px);
  padding-top: 32px;
  border-top: 1px solid var(--parchment);
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 0 clamp(32px, 6vw, 96px);
}

.care .atelier__sub {
  margin: 4px 0 20px;
}

.care__list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px 32px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.care__list li {
  position: relative;
  padding-left: 22px;
  color: var(--ink-soft);
}

.care__list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.78em;
  width: 10px;
  height: 1px;
  background: var(--gold);
}

@media (max-width: 900px) {
  .atelier__top,
  .atelier__process,
  .care {
    grid-template-columns: minmax(0, 1fr);
  }
  .atelier__figure {
    justify-items: start;
  }
}

@media (max-width: 640px) {
  .steps,
  .care__list {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
