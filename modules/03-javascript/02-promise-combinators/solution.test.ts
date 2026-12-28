import { expect, test } from 'vitest'
import { collectWidgets, firstAvailable, firstOutcome, loadDashboard } from './solution'

// Заглушка ученика может выбросить ошибку до подписки на входной Promise.
function rejected(reason: unknown) {
  const promise = Promise.reject(reason)
  void promise.catch(() => {})
  return promise
}

function delayed() {
  let finish!: (value: string) => void
  const promise = new Promise<string>(resolve => { finish = resolve })
  return { promise, finish }
}

test('панель сохраняет порядок входа и исходный массив', async () => {
  const slow = delayed()
  const result = loadDashboard(Object.freeze([slow.promise, Promise.resolve('b')]))
  slow.finish('a')
  await expect(result).resolves.toEqual(['a', 'b'])
})

test('панель сообщает об отказе до завершения остальных', async () => {
  const error = new Error('offline')
  await expect(loadDashboard([delayed().promise, rejected(error)])).rejects.toBe(error)
})

test('отчёт содержит и поздний успех, и ранний отказ', async () => {
  const slow = delayed()
  const report = collectWidgets([slow.promise, rejected('offline')])
  slow.finish('ok')
  await expect(report).resolves.toEqual([
    { status: 'fulfilled', value: 'ok' },
    { status: 'rejected', reason: 'offline' },
  ])
})

test('первый исход может быть ошибкой', async () => {
  await expect(firstOutcome([delayed().promise, rejected('timeout')])).rejects.toBe('timeout')
})

test('первый исход может быть успехом', async () => {
  await expect(firstOutcome<string | number>([delayed().promise, Promise.resolve(0)])).resolves.toBe(0)
})

test('первый успех пропускает ошибки и не ждёт зависший источник', async () => {
  await expect(firstAvailable([rejected('x'), delayed().promise, Promise.resolve('')])).resolves.toBe('')
})

test('все причины отказа доступны в исходном порядке', async () => {
  await expect(firstAvailable([rejected(1), rejected(2)])).rejects
    .toMatchObject({ name: 'AggregateError', errors: [1, 2] })
})

test('пустые наборы', async () => {
  await expect(loadDashboard([])).resolves.toEqual([])
  await expect(collectWidgets([])).resolves.toEqual([])
  await expect(firstAvailable([])).rejects.toBeInstanceOf(AggregateError)
  const pending = firstOutcome([]).then(() => 'settled', () => 'settled')
  const tick = new Promise(resolve => setTimeout(() => resolve('pending'), 0))
  await expect(Promise.race([pending, tick])).resolves.toBe('pending')
})
