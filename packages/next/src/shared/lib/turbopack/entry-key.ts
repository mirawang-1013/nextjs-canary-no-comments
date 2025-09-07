
export type EntryKeyType = 'app' | 'pages' | 'root' | 'assets'
export type EntryKeySide = 'client' | 'server'


export type EntryKey =
  `{"type":"${EntryKeyType}","side":"${EntryKeyType}","page":"${string}"}`


export function getEntryKey(
  type: EntryKeyType,
  side: EntryKeySide,
  page: string
): EntryKey {
  return JSON.stringify({ type, side, page }) as EntryKey
}


export function splitEntryKey(key: EntryKey): {
  type: EntryKeyType
  side: EntryKeySide
  page: string
} {
  return JSON.parse(key)
}
