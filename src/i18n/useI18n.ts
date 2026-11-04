import { computed, ref, watch } from 'vue'
import { messages, type Locale } from './messages'

const STORAGE_KEY = 'ishique:locale'
const htmlLang: Record<Locale, string> = { az: 'az', ru: 'ru', en: 'en' }

function initialLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'az' || saved === 'ru' || saved === 'en') return saved
  } catch {
    /* storage can be unavailable (private mode, sandboxed previews) */
  }
  const nav = (typeof navigator !== 'undefined' ? navigator.language : 'en').toLowerCase()
  if (nav.startsWith('az')) return 'az'
  if (nav.startsWith('ru')) return 'ru'
  return 'en'
}

const locale = ref<Locale>(initialLocale())

watch(
  locale,
  (value) => {
    document.documentElement.lang = htmlLang[value]
    try {
      localStorage.setItem(STORAGE_KEY, value)
    } catch {
      /* ignore */
    }
  },
  { immediate: true },
)

const m = computed(() => messages[locale.value])

export function useI18n() {
  return {
    locale,
    m,
    setLocale(value: Locale) {
      locale.value = value
    },
  }
}
