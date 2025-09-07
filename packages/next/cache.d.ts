export { unstable_cache } from 'next/dist/server/web/spec-extension/unstable-cache'

export {
  revalidatePath,
  revalidateTag,
  unstable_expirePath,
  unstable_expireTag,
} from 'next/dist/server/web/spec-extension/revalidate'

export { unstable_noStore } from 'next/dist/server/web/spec-extension/unstable-no-store'

export { cacheTag as unstable_cacheTag } from 'next/dist/server/use-cache/cache-tag'


export function unstable_cacheLife(profile: 'default'): void


export function unstable_cacheLife(profile: 'seconds'): void


export function unstable_cacheLife(profile: 'minutes'): void


export function unstable_cacheLife(profile: 'hours'): void


export function unstable_cacheLife(profile: 'days'): void


export function unstable_cacheLife(profile: 'weeks'): void


export function unstable_cacheLife(profile: 'max'): void


export function unstable_cacheLife(profile: string): void


export function unstable_cacheLife(profile: {
  
  stale?: number
  
  revalidate?: number
  
  expire?: number
}): void
