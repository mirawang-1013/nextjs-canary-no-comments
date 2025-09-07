function requireRoot(s) {
  return require(`pkg/${s}`)
}
function requireExact(s) {
  return require(`pkg/exact-${s}`)
}
function requireWildcardSuffix(s) {
  return require(`pkg/wildcard-suffix-${s}`)
}
function requireWildcard(s) {
  return require(`pkg/wildcard-${s}`)
}
function requireExactAConstantSuffix(s) {
  return require(`pkg/${s}exact-a`)
}

it('should correctly handle dynamic requests into exports field (exact)', () => {
  
  
  
  expect(requireExact('c').default).toBe('c')
})

it('should correctly handle dynamic requests into exports field (wildcard with suffix)', () => {
  expect(requireWildcardSuffix('a').default).toBe('a')
  expect(requireWildcardSuffix('b').default).toBe('b')
  expect(requireWildcardSuffix('c').default).toBe('c')
})

it('should correctly handle dynamic requests into exports field (wildcard)', () => {
  expect(requireWildcard('a').default).toBe('a')
  expect(requireWildcard('b').default).toBe('b')
  expect(requireWildcard('c').default).toBe('c')
})

it('should correctly handle dynamic requests into exports field (empty dynamic prefix)', () => {
  
  

  expect(requireExactAConstantSuffix('sub/').default).toBe('a')
})

it('should correctly handle dynamic requests into exports field (mixed)', () => {
  
  
  expect(requireRoot('sub/exact-a').default).toBe('a')
  
  

  
  
  
  
  
  
})
