<script setup lang="ts">
/**
 * The flame that sits over the "I" in the Ishique wordmark.
 * state:
 *  - "off"    nothing visible (before the intro ignites it)
 *  - "ignite" plays the spark → flame → glow sequence once, then flickers
 *  - "lit"    static logo flame with a gentle flicker
 *  - "still"  logo flame, no motion (print-like)
 */
withDefaults(defineProps<{ state?: 'off' | 'ignite' | 'lit' | 'still'; glow?: boolean }>(), {
  state: 'lit',
  glow: true,
})

const uid = `fl${Math.random().toString(36).slice(2, 8)}`
</script>

<template>
  <span class="flame" :class="[`flame--${state}`, { 'flame--glow': glow }]" aria-hidden="true">
    <span class="flame__glow" />
    <span class="flame__spark" />
    <svg class="flame__svg" viewBox="0 0 24 40" focusable="false">
      <defs>
        <linearGradient :id="`${uid}-outer`" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="var(--flame-tip, #c89a55)" />
          <stop offset="1" stop-color="var(--flame-base, #a8793a)" />
        </linearGradient>
        <linearGradient :id="`${uid}-inner`" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff6dc" />
          <stop offset="1" stop-color="#f6dca3" />
        </linearGradient>
      </defs>
      <g class="flame__body">
        <g class="flame__sway">
          <path
            :fill="`url(#${uid}-outer)`"
            d="M12 1C13.7 7.4 21 12.4 21 24.4C21 32.2 17 37.6 12 37.6C7 37.6 3 32.2 3 24.4C3 15.6 10 10.6 12 1Z"
          />
          <path
            class="flame__core"
            :fill="`url(#${uid}-inner)`"
            d="M12 17.2C12.9 20.6 16.1 22.8 16.1 27.6C16.1 31.4 14.3 34 12 34C9.7 34 7.9 31.4 7.9 27.6C7.9 23.8 11.2 21.6 12 17.2Z"
          />
        </g>
      </g>
    </svg>
  </span>
</template>

<style scoped>
.flame {
  position: relative;
  display: inline-block;
  width: 0.6em;
  height: 1em;
  line-height: 0;
}

.flame__svg {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.flame__body,
.flame__sway {
  transform-box: fill-box;
  transform-origin: 50% 96%;
}

.flame__glow {
  position: absolute;
  left: 50%;
  top: 58%;
  width: 3.4em;
  height: 3.4em;
  border-radius: 50%;
  translate: -50% -50%;
  background: radial-gradient(
    circle,
    color-mix(in srgb, var(--flame) 55%, transparent) 0%,
    color-mix(in srgb, var(--flame) 18%, transparent) 38%,
    transparent 70%
  );
  opacity: 0;
  pointer-events: none;
}

.flame__spark {
  position: absolute;
  left: 50%;
  bottom: 4%;
  width: 0.16em;
  height: 0.16em;
  border-radius: 50%;
  translate: -50% 0;
  background: #fff4d6;
  box-shadow: 0 0 0.25em 0.08em var(--flame);
  opacity: 0;
  pointer-events: none;
}

/* Off */
.flame--off .flame__body {
  transform: scale(0.1, 0.05);
  opacity: 0;
}

/* Lit: subtle two-rate flicker so it never reads as a loop */
.flame--lit.flame--glow .flame__glow,
.flame--ignite.flame--glow .flame__glow {
  opacity: 0.55;
  animation: glow-breathe 3.1s ease-in-out infinite;
}
.flame--lit .flame__body {
  animation: flicker 1.9s ease-in-out infinite;
}
.flame--lit .flame__sway {
  animation: sway 2.7s ease-in-out infinite;
}

/* Ignite: spark, then the flame rises from the wick, then glow and flicker take over */
.flame--ignite .flame__spark {
  animation: spark 520ms var(--ease-out) forwards;
}
.flame--ignite .flame__body {
  opacity: 0;
  animation:
    ignite 1100ms var(--ease-out) 180ms forwards,
    flicker 1.9s ease-in-out 1300ms infinite;
}
.flame--ignite .flame__sway {
  animation: sway 2.7s ease-in-out 1300ms infinite;
}
.flame--ignite.flame--glow .flame__glow {
  opacity: 0;
  animation:
    glow-in 1400ms var(--ease-out) 320ms forwards,
    glow-breathe 3.1s ease-in-out 1720ms infinite;
}

@keyframes spark {
  0% {
    opacity: 0;
    transform: scale(0.2);
  }
  35% {
    opacity: 1;
    transform: scale(1.6);
  }
  100% {
    opacity: 0;
    transform: scale(0.6) translateY(-0.3em);
  }
}

@keyframes ignite {
  0% {
    opacity: 0;
    transform: scale(0.18, 0.08);
  }
  28% {
    opacity: 1;
    transform: scale(0.55, 0.7);
  }
  55% {
    transform: scale(1.08, 1.16);
  }
  78% {
    transform: scale(0.97, 0.96);
  }
  100% {
    opacity: 1;
    transform: scale(1, 1);
  }
}

@keyframes flicker {
  0%,
  100% {
    transform: scale(1, 1);
  }
  22% {
    transform: scale(0.98, 1.04);
  }
  47% {
    transform: scale(1.02, 0.97);
  }
  71% {
    transform: scale(0.99, 1.03);
  }
}

@keyframes sway {
  0%,
  100% {
    transform: skewX(0deg);
  }
  30% {
    transform: skewX(-2.4deg);
  }
  65% {
    transform: skewX(1.8deg);
  }
}

@keyframes glow-in {
  from {
    opacity: 0;
    transform: scale(0.4);
  }
  to {
    opacity: 0.55;
    transform: scale(1);
  }
}

@keyframes glow-breathe {
  0%,
  100% {
    opacity: 0.55;
  }
  50% {
    opacity: 0.4;
  }
}

@media (prefers-reduced-motion: reduce) {
  .flame--ignite .flame__body {
    animation: flame-fade 700ms ease forwards;
  }
  .flame--ignite .flame__spark,
  .flame--lit .flame__body,
  .flame--lit .flame__sway,
  .flame--ignite .flame__sway {
    animation: none;
  }
  .flame--ignite.flame--glow .flame__glow,
  .flame--lit.flame--glow .flame__glow {
    opacity: 0.5;
    animation: none;
  }
}

@keyframes flame-fade {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
