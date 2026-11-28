import { pluralizeStickers } from './pluralize'

export const describeCart = (count: number) =>
  `Carrito, ${pluralizeStickers(count)}`
