const ORDER_PREFIX = 'HS-'
const ORDER_CODE_LENGTH = 6
const ORDER_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'

export const createOrderNumber = () => {
  const randomValues = crypto.getRandomValues(
    new Uint32Array(ORDER_CODE_LENGTH),
  )
  const code = Array.from(
    randomValues,
    (value) => ORDER_ALPHABET[value % ORDER_ALPHABET.length],
  ).join('')

  return `${ORDER_PREFIX}${code}`
}
