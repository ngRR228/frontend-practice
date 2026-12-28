export interface Cart {
  add: (amount: number) => void
  total: () => number
}

export function createCart(): Cart {
  throw new Error('TODO: createCart')
}
