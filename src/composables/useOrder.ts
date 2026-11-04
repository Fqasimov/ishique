import { DIRECT_URL } from '../data/products'
import { useToast } from './useToast'
import { useI18n } from '../i18n/useI18n'

/**
 * Instagram Direct links cannot carry a prefilled message, so the order text is
 * copied to the clipboard first and the person pastes it into the chat.
 * Must run inside the click handler for clipboard access.
 */
export function useOrder() {
  const { m } = useI18n()
  const { show } = useToast()

  async function copyAndNotify(text: string) {
    try {
      await navigator.clipboard.writeText(text)
      show(m.value.personalise.copied)
    } catch {
      show(m.value.personalise.copyFailed, text)
    }
  }

  return { copyAndNotify, DIRECT_URL }
}
