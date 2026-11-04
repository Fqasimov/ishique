import type { Messages } from '../i18n/messages'

export type ProductId = keyof Messages['products']
export type Category = 'personalised' | 'sculptural'

export interface ProductImage {
  src: string
  /** Short visual description used as alt text */
  alt: string
}

export interface Product {
  id: ProductId
  category: Category
  images: ProductImage[]
  /** Card aspect ratio, matches the photography */
  ratio: string
}

export const img = (file: string) => `${import.meta.env.BASE_URL}images/${file}`

export const products: Product[] = [
  {
    id: 'zodiac',
    category: 'personalised',
    ratio: '4 / 5',
    images: [
      { src: img('zodiac-duo.jpg'), alt: 'Two amber jar candles with Libra and Virgo labels beside a cream Ishique gift box' },
      { src: img('zodiac-flatlay.jpg'), alt: 'Amber jars seen from above, one open to show the ivory wax' },
      { src: img('zodiac-gift-set.jpg'), alt: 'Amber jar candle next to its cream gift box and gift bag' },
    ],
  },
  {
    id: 'lemon',
    category: 'sculptural',
    ratio: '4 / 5',
    images: [
      { src: img('lemons-basket.jpg'), alt: 'Lemon-shaped candles with cotton wicks and leaves in a basket of tissue paper' },
      { src: img('lemons-box.jpg'), alt: 'Four lemon candles in an open white gift box, one lit on a plate' },
    ],
  },
  {
    id: 'rose',
    category: 'sculptural',
    ratio: '4 / 5',
    images: [{ src: img('rose.jpg'), alt: 'A deep red rose-shaped candle with a white cotton wick, on cream' }],
  },
  {
    id: 'cheese',
    category: 'sculptural',
    ratio: '4 / 5',
    images: [
      { src: img('cheese-board.jpg'), alt: 'A lit wedge of cheese candle on a round wooden board with a cheese knife' },
      { src: img('cheese-grapes.jpg'), alt: 'Two lit cheese candles on an olive-wood board, a hand holding red grapes above' },
    ],
  },
  {
    id: 'squirrel',
    category: 'sculptural',
    ratio: '4 / 5',
    images: [{ src: img('squirrels.jpg'), alt: 'Two detailed squirrel candles in chestnut and hazelnut brown on a book' }],
  },
]

export const INSTAGRAM_URL = 'https://www.instagram.com/ishique.atelier/'
export const DIRECT_URL = 'https://ig.me/m/ishique.atelier'
