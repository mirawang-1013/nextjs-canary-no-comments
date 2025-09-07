import type { ReadonlyURLSearchParams } from 'next/navigation'

declare module 'next/navigation' {
  
  export function useSearchParams(): ReadonlyURLSearchParams | null

  
  export function usePathname(): string | null

  
  export function useParams<
    T extends Record<string, string | string[]> = Record<
      string,
      string | string[]
    >,
  >(): T | null

  
  export function useSelectedLayoutSegments(): string[] | null

  
  export function useSelectedLayoutSegment(): string | null
}
