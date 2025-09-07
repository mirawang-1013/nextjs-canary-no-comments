
export type Prefix<T extends any[]> = T extends [infer First, ...infer Rest]
  ? [] | [First] | [First, ...Prefix<Rest>]
  : []

export type TupleMap<Keypath extends Array<any>, V> = {
  set(keys: Prefix<Keypath>, value: V): void
  get(keys: Prefix<Keypath>): V | null
  delete(keys: Prefix<Keypath>): void
}


export function createTupleMap<Keypath extends Array<any>, V>(): TupleMap<
  Keypath,
  V
> {
  type MapEntryShared = {
    parent: MapEntry | null
    key: any
    map: Map<any, MapEntry> | null
  }

  type EmptyMapEntry = MapEntryShared & {
    value: null
    hasValue: false
  }

  type FullMapEntry = MapEntryShared & {
    value: V
    hasValue: true
  }

  type MapEntry = EmptyMapEntry | FullMapEntry

  let rootEntry: MapEntry = {
    parent: null,
    key: null,
    hasValue: false,
    value: null,
    map: null,
  }

  
  
  
  
  
  let lastAccessedEntry: MapEntry | null = null
  let lastAccessedKeys: Prefix<Keypath> | null = null

  function getOrCreateEntry(keys: Prefix<Keypath>): MapEntry {
    if (lastAccessedKeys === keys) {
      return lastAccessedEntry!
    }

    
    
    let entry = rootEntry
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i]
      let map = entry.map
      if (map !== null) {
        const existingEntry = map.get(key)
        if (existingEntry !== undefined) {
          
          entry = existingEntry
          continue
        }
      } else {
        map = new Map()
        entry.map = map
      }
      
      const newEntry: MapEntry = {
        parent: entry,
        key,
        value: null,
        hasValue: false,
        map: null,
      }
      map.set(key, newEntry)
      entry = newEntry
    }

    lastAccessedKeys = keys
    lastAccessedEntry = entry

    return entry
  }

  function getEntryIfExists(keys: Prefix<Keypath>): MapEntry | null {
    if (lastAccessedKeys === keys) {
      return lastAccessedEntry
    }

    
    
    let entry = rootEntry
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i]
      let map = entry.map
      if (map !== null) {
        const existingEntry = map.get(key)
        if (existingEntry !== undefined) {
          
          entry = existingEntry
          continue
        }
      }
      
      return null
    }

    lastAccessedKeys = keys
    lastAccessedEntry = entry

    return entry
  }

  function set(keys: Prefix<Keypath>, value: V): void {
    const entry = getOrCreateEntry(keys)
    entry.hasValue = true
    entry.value = value
  }

  function get(keys: Prefix<Keypath>): V | null {
    const entry = getEntryIfExists(keys)
    if (entry === null || !entry.hasValue) {
      return null
    }
    return entry.value
  }

  function deleteEntry(keys: Prefix<Keypath>): void {
    const entry = getEntryIfExists(keys)
    if (entry === null || !entry.hasValue) {
      return
    }

    
    const deletedEntry: EmptyMapEntry = entry as any
    deletedEntry.hasValue = false
    deletedEntry.value = null

    
    if (deletedEntry.map === null) {
      
      
      

      
      
      lastAccessedEntry = null
      lastAccessedKeys = null

      let parent = deletedEntry.parent
      let key = deletedEntry.key
      while (parent !== null) {
        const parentMap = parent.map
        if (parentMap !== null) {
          parentMap.delete(key)
          if (parentMap.size === 0) {
            
            parent.map = null
            if (parent.value === null) {
              
              
              key = parent.key
              parent = parent.parent
              continue
            }
          }
        }
        
        break
      }
    }
  }

  return {
    set,
    get,
    delete: deleteEntry,
  }
}
