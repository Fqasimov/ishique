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
  gap: var(--s-7) var(--col-gap);
  align-items: start;
}

.atelier__head {
  display: grid;
  gap: var(--stack);
  justify-items: start;
}

.atelier__title {
  font-size: var(--fs-3xl);
  font-weight: 300;
  line-height: var(--lh-display);
  font-style: italic;
  color: var(--ink);
}

.entry {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--s-1) var(--s-4);
  margin: 0;
  padding: var(--s-4) 0 0;
  border-top: 1px solid var(--parchment);
  font-size: var(--fs-sm);
  color: var(--ink-soft);
}

.entry dd {
  margin: 0;
}

.entry__word {
  font-family: var(--font-display);
  font-size: var(--fs-lg);
  font-weight: 600;
  color: var(--ink);
}

.entry__ipa {
  font-family: var(--font-display);
  font-size: var(--fs-md);
}

.entry__pos {
  font-style: italic;
  font-family: var(--font-display);
  font-size: var(--fs-md);
  color: var(--gold-text);
}

.entry__def {
  flex-basis: 100%;
}

.atelier__story {
  display: grid;
  gap: var(--s-5);
  padding-top: var(--s-3);
  font-size: var(--fs-md);
  line-height: var(--lh-body);
  color: var(--ink-soft);
  max-width: 34rem;
}

.atelier__first {
  font-family: var(--font-display);
  font-size: var(--fs-lg);
  line-height: var(--lh-heading);
  color: var(--ink);
}

.atelier__process {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: var(--s-7) var(--col-gap);
  align-items: end;
  margin-top: var(--section);
}

.atelier__figure {
  display: grid;
  justify-items: center;
  padding-top: 40px;
}

.atelier__sub {
  font-family: var(--font-sans);
  font-size: var(--fs-xs);
  font-weight: 600;
  letter-spacing: var(--track-label);
  text-transform: uppercase;
  color: var(--gold-text);
  margin-bottom: var(--s-5);
}

.steps {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--s-6);
  margin: 0;
  padding: 0;
  list-style: none;
}

.step {
  display: grid;
  align-content: start;
  gap: var(--s-3);
  padding-top: var(--s-5);
  border-top: 1px solid var(--ink);
}

.step__num {
  font-family: var(--font-display);
  font-size: var(--fs-base);
  font-style: italic;
  color: var(--gold-text);
  font-variant-numeric: tabular-nums;
}

.step__title {
  font-family: var(--font-display);
  font-size: var(--fs-xl);
  font-weight: 400;
  line-height: 1;
  margin: 0;
}

.step__text {
  color: var(--ink-soft);
}

.care {
  margin-top: var(--block);
  padding-top: var(--s-6);
  border-top: 1px solid var(--parchment);
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 0 var(--col-gap);
}

.care .atelier__sub {
  margin: var(--s-1) 0 var(--s-5);
}

.care__list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--s-4) var(--s-6);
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
