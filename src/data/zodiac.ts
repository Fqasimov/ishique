import type { Locale } from '../i18n/messages'

export type ZodiacId =
  | 'aries'
  | 'taurus'
  | 'gemini'
  | 'cancer'
  | 'leo'
  | 'virgo'
  | 'libra'
  | 'scorpio'
  | 'sagittarius'
  | 'capricorn'
  | 'aquarius'
  | 'pisces'

export interface ZodiacSign {
  id: ZodiacId
  /** Unicode glyph followed by the text-presentation selector, so it never renders as an emoji */
  glyph: string
  /** Day.month range, e.g. 21.03–19.04 */
  dates: string
  name: Record<Locale, string>
}

const text = (codepoint: number) => String.fromCodePoint(codepoint) + '︎'

export const zodiac: ZodiacSign[] = [
  { id: 'aries', glyph: text(0x2648), dates: '21.03–19.04', name: { en: 'Aries', az: 'Qoç', ru: 'Овен' } },
  { id: 'taurus', glyph: text(0x2649), dates: '20.04–20.05', name: { en: 'Taurus', az: 'Buğa', ru: 'Телец' } },
  { id: 'gemini', glyph: text(0x264a), dates: '21.05–20.06', name: { en: 'Gemini', az: 'Əkizlər', ru: 'Близнецы' } },
  { id: 'cancer', glyph: text(0x264b), dates: '21.06–22.07', name: { en: 'Cancer', az: 'Xərçəng', ru: 'Рак' } },
  { id: 'leo', glyph: text(0x264c), dates: '23.07–22.08', name: { en: 'Leo', az: 'Şir', ru: 'Лев' } },
  { id: 'virgo', glyph: text(0x264d), dates: '23.08–22.09', name: { en: 'Virgo', az: 'Qız', ru: 'Дева' } },
  { id: 'libra', glyph: text(0x264e), dates: '23.09–22.10', name: { en: 'Libra', az: 'Tərəzi', ru: 'Весы' } },
  { id: 'scorpio', glyph: text(0x264f), dates: '23.10–21.11', name: { en: 'Scorpio', az: 'Əqrəb', ru: 'Скорпион' } },
  { id: 'sagittarius', glyph: text(0x2650), dates: '22.11–21.12', name: { en: 'Sagittarius', az: 'Oxatan', ru: 'Стрелец' } },
  { id: 'capricorn', glyph: text(0x2651), dates: '22.12–19.01', name: { en: 'Capricorn', az: 'Oğlaq', ru: 'Козерог' } },
  { id: 'aquarius', glyph: text(0x2652), dates: '20.01–18.02', name: { en: 'Aquarius', az: 'Dolça', ru: 'Водолей' } },
  { id: 'pisces', glyph: text(0x2653), dates: '19.02–20.03', name: { en: 'Pisces', az: 'Balıqlar', ru: 'Рыбы' } },
]

/** The three affirmations printed on the jar label, as on the atelier's own labels */
export const affirmations: Record<Locale, [string, string, string]> = {
  az: ['Mən şərtsiz olaraq sevilirəm.', 'Mən şərtsiz olaraq dəyərliyəm.', 'Mən şərtsiz olaraq layiqəm.'],
  ru: ['Меня любят безусловно.', 'Моя ценность безусловна.', 'Я заслуживаю лучшего.'],
  en: ['I am unconditionally loved.', 'I am unconditionally valued.', 'I am unconditionally worthy.'],
}

export const languageNames: Record<Locale, string> = {
  az: 'Azərbaycanca',
  ru: 'Русский',
  en: 'English',
}
