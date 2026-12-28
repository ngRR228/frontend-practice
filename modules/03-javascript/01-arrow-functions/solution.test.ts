import { expect, test } from 'vitest'
import { createCart } from './solution'

test('сумма новой корзины и два пополнения', () => {
  const cart = createCart()
  expect(cart.total()).toBe(0)
  cart.add(20)
  cart.add(0.5)
  expect(cart.total()).toBe(20.5)
})

test('невалидные суммы не портят накопленное значение', () => {
  const cart = createCart()
  cart.add(5)
  for (const value of [0, -1, NaN, Infinity, -Infinity]) {
    cart.add(value)
    expect(cart.total()).toBe(5)
  }
})

test('отделённые методы сохраняют корзину даже с чужим this', () => {
  const { add, total } = createCart()
  const other = createCart()
  add(4)
  add.call(other, 8)
  expect(total()).toBe(12)
  expect(total.call(other)).toBe(12)
  expect(other.total()).toBe(0)
})
