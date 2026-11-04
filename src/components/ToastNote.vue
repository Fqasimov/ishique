<script setup lang="ts">
import { useToast } from '../composables/useToast'

const { toast, dismiss } = useToast()
</script>

<template>
  <div class="toast-wrap" aria-live="polite">
    <Transition name="toast">
      <div v-if="toast" :key="toast.id" class="toast" role="status">
        <svg class="toast__icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="1.6" /></svg>
        <div class="toast__body">
          <p>{{ toast.text }}</p>
          <pre v-if="toast.detail" class="toast__detail">{{ toast.detail }}</pre>
        </div>
        <button type="button" class="toast__x" aria-label="Dismiss" @click="dismiss">×</button>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.toast-wrap {
  position: fixed;
  left: 0;
  right: 0;
  bottom: calc(20px + env(safe-area-inset-bottom, 0px));
  z-index: 90;
  display: flex;
  justify-content: center;
  padding-left: max(16px, env(safe-area-inset-left, 0px));
  padding-right: max(16px, env(safe-area-inset-right, 0px));
  pointer-events: none;
}

.toast {
  display: flex;
  align-items: flex-start;
  gap: var(--s-3);
  max-width: 460px;
  padding: 14px 14px 14px 18px;
  border-radius: 14px;
  background: var(--ink);
  color: var(--wax);
  box-shadow: 0 20px 50px -20px rgb(var(--shadow) / 0.6);
  pointer-events: auto;
  font-size: var(--fs-sm);
}

.toast__icon {
  flex: none;
  width: 18px;
  height: 18px;
  margin-top: 2px;
  color: var(--flame);
}

.toast__body {
  min-width: 0;
}

.toast__detail {
  margin: 8px 0 0;
  white-space: pre-wrap;
  font: inherit;
  font-size: var(--fs-xs);
  opacity: 0.85;
  user-select: all;
}

.toast__x {
  flex: none;
  width: 28px;
  height: 28px;
  margin: -4px -2px 0 0;
  border-radius: 50%;
  font-size: var(--fs-lg);
  line-height: 1;
  color: inherit;
  opacity: 0.7;
}

.toast-enter-active {
  transition:
    opacity 300ms ease,
    transform 420ms var(--ease-out);
}
.toast-leave-active {
  transition:
    opacity 200ms ease,
    transform 200ms ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(12px) scale(0.98);
}
</style>
