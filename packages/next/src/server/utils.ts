import { BLOCKED_PAGES } from '../shared/lib/constants'

export function isBlockedPage(page: string): boolean {
  return BLOCKED_PAGES.includes(page)
}

export function cleanAmpPath(pathname: string): string {
  if (pathname.match(/\?amp=(y|yes|true|1)/)) {
    pathname = pathname.replace(/\?amp=(y|yes|true|1)&?/, '?')
  }
  if (pathname.match(/&amp=(y|yes|true|1)/)) {
    pathname = pathname.replace(/&amp=(y|yes|true|1)/, '')
  }
  pathname = pathname.replace(/\?$/, '')
  return pathname
}

type AnyFunc<T> = (this: T, ...args: any) => any
export function debounce<T, F extends AnyFunc<T>>(
  fn: F,
  ms: number,
  maxWait = Infinity
) {
  let timeoutId: undefined | NodeJS.Timeout

  
  let startTime = 0
  
  let lastCall = 0

  
  let args: Parameters<F>, context: T

  
  
  function run() {
    const now = Date.now()
    const diff = lastCall + ms - now

    
    
    
    if (diff <= 0 || startTime + maxWait >= now) {
      
      
      timeoutId = undefined
      fn.apply(context, args)
    } else {
      
      
      
      timeoutId = setTimeout(run, diff)
    }
  }

  return function (this: T, ...passedArgs: Parameters<F>) {
    
    
    args = passedArgs
    context = this

    
    
    
    
    lastCall = Date.now()

    
    if (timeoutId === undefined) {
      startTime = lastCall
      timeoutId = setTimeout(run, ms)
    }
  }
}
