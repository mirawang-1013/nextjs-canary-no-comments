
class LRUNode<T> {
  public readonly key: string
  public data: T
  public size: number
  public prev: LRUNode<T> | SentinelNode<T> | null = null
  public next: LRUNode<T> | SentinelNode<T> | null = null

  constructor(key: string, data: T, size: number) {
    this.key = key
    this.data = data
    this.size = size
  }
}


class SentinelNode<T> {
  public prev: LRUNode<T> | SentinelNode<T> | null = null
  public next: LRUNode<T> | SentinelNode<T> | null = null
}


export class LRUCache<T> {
  private readonly cache: Map<string, LRUNode<T>> = new Map()
  private readonly head: SentinelNode<T>
  private readonly tail: SentinelNode<T>
  private totalSize: number = 0
  private readonly maxSize: number
  private readonly calculateSize: ((value: T) => number) | undefined

  constructor(maxSize: number, calculateSize?: (value: T) => number) {
    this.maxSize = maxSize
    this.calculateSize = calculateSize

    
    
    this.head = new SentinelNode<T>()
    this.tail = new SentinelNode<T>()
    this.head.next = this.tail
    this.tail.prev = this.head
  }

  
  private addToHead(node: LRUNode<T>): void {
    node.prev = this.head
    node.next = this.head.next
    
    this.head.next!.prev = node
    this.head.next = node
  }

  
  private removeNode(node: LRUNode<T>): void {
    
    node.prev!.next = node.next
    node.next!.prev = node.prev
  }

  
  private moveToHead(node: LRUNode<T>): void {
    this.removeNode(node)
    this.addToHead(node)
  }

  
  private removeTail(): LRUNode<T> {
    const lastNode = this.tail.prev as LRUNode<T>
    
    this.removeNode(lastNode)
    return lastNode
  }

  
  public set(key: string, value: T): void {
    const size = this.calculateSize?.(value) ?? 1
    if (size > this.maxSize) {
      console.warn('Single item size exceeds maxSize')
      return
    }

    const existing = this.cache.get(key)
    if (existing) {
      
      existing.data = value
      this.totalSize = this.totalSize - existing.size + size
      existing.size = size
      this.moveToHead(existing)
    } else {
      
      const newNode = new LRUNode(key, value, size)
      this.cache.set(key, newNode)
      this.addToHead(newNode)
      this.totalSize += size
    }

    
    while (this.totalSize > this.maxSize && this.cache.size > 0) {
      const tail = this.removeTail()
      this.cache.delete(tail.key)
      this.totalSize -= tail.size
    }
  }

  
  public has(key: string): boolean {
    return this.cache.has(key)
  }

  
  public get(key: string): T | undefined {
    const node = this.cache.get(key)
    if (!node) return undefined

    
    this.moveToHead(node)

    return node.data
  }

  
  public *[Symbol.iterator](): IterableIterator<[string, T]> {
    let current = this.head.next
    while (current && current !== this.tail) {
      
      const node = current as LRUNode<T>
      yield [node.key, node.data]
      current = current.next
    }
  }

  
  public remove(key: string): void {
    const node = this.cache.get(key)
    if (!node) return

    this.removeNode(node)
    this.cache.delete(key)
    this.totalSize -= node.size
  }

  
  public get size(): number {
    return this.cache.size
  }

  
  public get currentSize(): number {
    return this.totalSize
  }
}
