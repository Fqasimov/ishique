import { ref } from 'vue'

export interface Toast {
  id: number
  text: string
  detail?: string
}

const toast = ref<Toast | null>(null)
let timer: ReturnType<typeof setTimeout> | undefined

export function useToast() {
  return {
    toast,
    show(text: string, detail?: string, duration = 4200) {
      clearTimeout(timer)
      toast.value = { id: Date.now(), text, detail }
      timer = setTimeout(() => (toast.value = null), detail ? duration * 2 : duration)
    },
    dismiss() {
      clearTimeout(timer)
      toast.value = null
    },
  }
}
