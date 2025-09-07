import type { DeepReadonly } from './deep-readonly'


export function deepFreeze<T extends object>(obj: T): DeepReadonly<T> {
  
  if (Object.isFrozen(obj)) return obj as DeepReadonly<T>

  
  
  if (Array.isArray(obj)) {
    for (const item of obj) {
      if (!item || typeof item !== 'object') continue
      deepFreeze(item)
    }

    return Object.freeze(obj) as DeepReadonly<T>
  }

  for (const value of Object.values(obj)) {
    if (!value || typeof value !== 'object') continue
    deepFreeze(value)
  }

  return Object.freeze(obj) as DeepReadonly<T>
}
