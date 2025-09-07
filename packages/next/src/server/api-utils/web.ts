

export function byteLength(payload: string): number {
  return new TextEncoder().encode(payload).buffer.byteLength
}
