import React, { Dispatch, useContext, useReducer } from 'react'

export type CartItemType = TItem & { quantity: number }

export type CartState = {
  [key: string]: CartItemType
}

export type CartAction =
  | { type: 'add'; item: TItem; quantity?: number }
  | { type: 'remove'; id: TItemId }
  | { type: 'set'; id: TItemId; quantity: number }
  | { type: 'clear' }

export const MIN_CART_QUANTITY = 1
export const MAX_CART_QUANTITY = 99

const defaultState = {} as CartState

const CartItemsContext = React.createContext(defaultState)
const CartDispatchContext = React.createContext((() => {}) as Dispatch<
  CartAction
>)

const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducers, defaultState)

  return (
    <CartItemsContext.Provider value={state}>
      <CartDispatchContext.Provider value={dispatch}>
        {children}
      </CartDispatchContext.Provider>
    </CartItemsContext.Provider>
  )
}

const clampQuantity = (quantity: number) =>
  Math.min(Math.max(quantity, MIN_CART_QUANTITY), MAX_CART_QUANTITY)

const addItem = (state: CartState, item: TItem, qtyToAdd: number) => {
  const existingCartItem = state[item.id]

  if (existingCartItem != undefined) {
    const quantity = clampQuantity(existingCartItem.quantity + qtyToAdd)
    return {
      ...state,
      [item.id]: {
        ...existingCartItem,
        quantity,
      },
    }
  }

  return {
    ...state,
    [item.id]: {
      ...item,
      quantity: clampQuantity(qtyToAdd),
    },
  }
}

const removeItem = (state: CartState, id: TItemId) => {
  if (state[id] == undefined) {
    return state
  }

  const newCartItems = { ...state }
  delete newCartItems[id]
  return newCartItems
}

const setItemQuantity = (state: CartState, id: TItemId, quantity: number) => {
  const existingCartItem = state[id]

  if (existingCartItem == undefined) {
    return state
  }

  return {
    ...state,
    [id]: {
      ...existingCartItem,
      quantity: clampQuantity(quantity),
    },
  }
}

function cartReducers(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'add':
      return addItem(state, action.item, action.quantity ?? 1)
    case 'remove':
      return removeItem(state, action.id)
    case 'set':
      return setItemQuantity(state, action.id, action.quantity)
    case 'clear':
      return defaultState
  }
}

const getCartSubTotal = (sum: number, item: CartItemType) => {
  sum += item.price * item.quantity
  return sum
}
const getCartCount = (sum: number, item: CartItemType) => sum + item.quantity
export const useCart = () => {
  const itemsById = useContext(CartItemsContext)
  const items = Object.values(itemsById)
  const count = items.reduce(getCartCount, 0)
  const subTotal = items.reduce(getCartSubTotal, 0)

  return {
    items,
    itemsById,
    count,
    subTotal,
  }
}
export const useCartMutations = () => {
  const dispatch = useContext(CartDispatchContext)

  const addToCart = (item: TItem, quantity?: number) =>
    dispatch({
      type: 'add',
      item: item,
      quantity,
    })

  const removeFromCart = (item: TItem) =>
    dispatch({
      type: 'remove',
      id: item.id,
    })

  const setQuantity = (id: TItemId, quantity: number) =>
    dispatch({
      type: 'set',
      id,
      quantity,
    })

  const clearCart = () => dispatch({ type: 'clear' })

  return {
    addToCart,
    removeFromCart,
    setQuantity,
    clearCart,
  }
}

export default CartProvider
