export function loadDashboard<T>(sources: readonly Promise<T>[]): Promise<T[]> {
  throw new Error('TODO: loadDashboard')
}

export function collectWidgets<T>(sources: readonly Promise<T>[]): Promise<PromiseSettledResult<T>[]> {
  throw new Error('TODO: collectWidgets')
}

export function firstOutcome<T>(sources: readonly Promise<T>[]): Promise<T> {
  throw new Error('TODO: firstOutcome')
}

export function firstAvailable<T>(sources: readonly Promise<T>[]): Promise<T> {
  throw new Error('TODO: firstAvailable')
}
