import type { Metadata } from 'next'
import CartItemList from '@components/CartItemList/CartItemList'

export const metadata: Metadata = {
  title: 'Carrito',
}

const CarritoPage = () => <CartItemList />

export default CarritoPage
