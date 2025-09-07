import type { AsyncLocalStorage } from 'async_hooks'


export type WithStore<Store extends {}, Context extends {}> = <Result>(
  storage: AsyncLocalStorage<Store>,
  context: Context,
  callback: (store: Store) => Result
) => Result
