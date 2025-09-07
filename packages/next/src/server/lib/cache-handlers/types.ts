
export type Timestamp = number

export interface CacheEntry {
  
  value: ReadableStream<Uint8Array>

  
  tags: string[]

  
  stale: number

  
  timestamp: Timestamp

  
  expire: number

  
  revalidate: number
}


export interface CacheHandler {
  
  get(cacheKey: string, softTags: string[]): Promise<undefined | CacheEntry>

  
  set(cacheKey: string, entry: Promise<CacheEntry>): Promise<void>

  
  expireTags(...tags: string[]): Promise<void>

  
  receiveExpiredTags(...tags: string[]): Promise<void>
}

export interface CacheHandlerV2 {
  
  get(cacheKey: string, softTags: string[]): Promise<undefined | CacheEntry>

  
  set(cacheKey: string, pendingEntry: Promise<CacheEntry>): Promise<void>

  
  refreshTags(): Promise<void>

  
  getExpiration(...tags: string[]): Promise<Timestamp>

  
  expireTags(...tags: string[]): Promise<void>
}


export type CacheHandlerCompat = CacheHandler | CacheHandlerV2
