import type { CartItemType } from '@store/Cart'
import { createOrderNumber } from './orderNumber'

export type OrderLine = {
  id: TItemId
  name: string
  image: Url
  quantity: number
  unitPrice: number
  lineTotal: number
}

export type Order = {
  number: string
  placedAt: string
  placedAtLabel: string
  lines: OrderLine[]
  count: number
  subTotal: number
  shipping: string
  total: number
}

const ORDER_SHIPPING = 'Se calcula al pagar'

const dateFormatter = new Intl.DateTimeFormat('es', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

const timeFormatter = new Intl.DateTimeFormat('es', {
  hour: '2-digit',
  minute: '2-digit',
})

const toOrderLine = (cartItem: CartItemType): OrderLine => ({
  id: cartItem.id,
  name: cartItem.name,
  image: cartItem.image,
  quantity: cartItem.quantity,
  unitPrice: cartItem.price,
  lineTotal: cartItem.price * cartItem.quantity,
})

const sumLineTotals = (sum: number, line: OrderLine) => sum + line.lineTotal

const sumQuantities = (sum: number, line: OrderLine) => sum + line.quantity

export const createOrder = (cartItems: CartItemType[]): Order => {
  const placedAt = new Date()
  const lines = cartItems.map(toOrderLine)
  const subTotal = lines.reduce(sumLineTotals, 0)

  return {
    number: createOrderNumber(),
    placedAt: placedAt.toISOString(),
    placedAtLabel: `${dateFormatter.format(placedAt)} · ${timeFormatter.format(placedAt)}`,
    lines,
    count: lines.reduce(sumQuantities, 0),
    subTotal,
    shipping: ORDER_SHIPPING,
    total: subTotal,
  }
}
