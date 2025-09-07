import type { Token } from 'next/dist/compiled/path-to-regexp'




const PARAM_SEPARATOR = '_NEXTSEP_'


export function hasAdjacentParameterIssues(route: string): boolean {
  if (typeof route !== 'string') return false

  
  
  
  if (/\/\(\.{1,3}\):[^/\s]+/.test(route)) {
    return true
  }

  
  
  if (/:[a-zA-Z_][a-zA-Z0-9_]*:[a-zA-Z_][a-zA-Z0-9_]*/.test(route)) {
    return true
  }

  return false
}


export function normalizeAdjacentParameters(route: string): string {
  let normalized = route

  
  normalized = normalized.replace(
    /(\([^)]*\)):([^/\s]+)/g,
    `$1${PARAM_SEPARATOR}:$2`
  )

  
  normalized = normalized.replace(/:([^:/\s)]+)(?=:)/g, `:$1${PARAM_SEPARATOR}`)

  return normalized
}


export function normalizeTokensForRegexp(tokens: Token[]): Token[] {
  return tokens.map((token) => {
    
    
    if (
      typeof token === 'object' &&
      token !== null &&
      
      'modifier' in token &&
      
      
      (token.modifier === '*' || token.modifier === '+') &&
      
      'prefix' in token &&
      'suffix' in token &&
      
      
      token.prefix === '' &&
      token.suffix === ''
    ) {
      
      
      
      return {
        ...token,
        prefix: '/',
      }
    }
    return token
  })
}


export function stripParameterSeparators(
  params: Record<string, any>
): Record<string, any> {
  const cleaned: Record<string, any> = {}

  for (const [key, value] of Object.entries(params)) {
    if (typeof value === 'string') {
      
      cleaned[key] = value.replace(new RegExp(`^${PARAM_SEPARATOR}`), '')
    } else if (Array.isArray(value)) {
      
      cleaned[key] = value.map((item) =>
        typeof item === 'string'
          ? item.replace(new RegExp(`^${PARAM_SEPARATOR}`), '')
          : item
      )
    } else {
      cleaned[key] = value
    }
  }

  return cleaned
}
