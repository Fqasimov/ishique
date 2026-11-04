import { computed, ref, watch } from 'vue'
import { messages, type Locale } from './messages'

const STORAGE_KEY = 'ishique:locale:v2'
/** Azerbaijani is the site's default; a visitor's own choice is remembered */
export const DEFAULT_LOCALE: Locale = 'az'
const htmlLang: Record<Locale, string> = { az: 'az', ru: 'ru', en: 'en' }

function initialLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'az' || saved === 'ru' || saved === 'en') return saved
  } catch {
    /* storage can be unavailable (private mode, sandboxed previews) */
  }
  return DEFAULT_LOCALE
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
