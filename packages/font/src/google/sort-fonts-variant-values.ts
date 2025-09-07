

export function sortFontsVariantValues(valA: string, valB: string) {
  
  if (valA.includes(',') && valB.includes(',')) {
    
    const [aPrefix, aSuffix] = valA.split(',', 2)
    const [bPrefix, bSuffix] = valB.split(',', 2)

    
    if (aPrefix === bPrefix) {
      
      return parseInt(aSuffix) - parseInt(bSuffix)
    } else {
      
      return parseInt(aPrefix) - parseInt(bPrefix)
    }
  }

  
  return parseInt(valA) - parseInt(valB)
}
