



export default function isError(err: unknown): err is Error {
  return (
    typeof err === 'object' && err !== null && 'name' in err && 'message' in err
  )
}

export function getProperError(err: unknown): Error {
  if (isError(err)) {
    return err
  }

  if (process.env.NODE_ENV === 'development') {
    
    
    if (typeof err === 'undefined') {
      return new Error('`undefined` was thrown instead of a real error')
    }

    if (err === null) {
      return new Error('`null` was thrown instead of a real error')
    }
  }

  return new Error(isPlainObject(err) ? JSON.stringify(err) : err + '')
}

function getObjectClassLabel(value: any): string {
  return Object.prototype.toString.call(value)
}

function isPlainObject(value: any): boolean {
  if (getObjectClassLabel(value) !== '[object Object]') {
    return false
  }

  const prototype = Object.getPrototypeOf(value)

  
  return prototype === null || prototype.hasOwnProperty('isPrototypeOf')
}
