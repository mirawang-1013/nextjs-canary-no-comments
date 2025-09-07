














const DOCTYPE_PREFIX = '<!DOCTYPE html>' 
const MAX_BUILD_ID_LENGTH = 24


export const DOC_PREFETCH_RANGE_HEADER_VALUE = 'bytes=0-63'

function escapeBuildId(buildId: string) {
  
  
  const truncated = buildId.slice(0, MAX_BUILD_ID_LENGTH)
  
  
  return truncated.replace(/-/g, '_')
}

export function insertBuildIdComment(originalHtml: string, buildId: string) {
  if (
    
    buildId.includes('-->') ||
    
    
    !originalHtml.startsWith(DOCTYPE_PREFIX)
  ) {
    
    
    
    
    
    return originalHtml
  }
  
  return originalHtml.replace(
    DOCTYPE_PREFIX,
    DOCTYPE_PREFIX + '<!--' + escapeBuildId(buildId) + '-->'
  )
}

export function doesExportedHtmlMatchBuildId(
  partialHtmlDocument: string,
  buildId: string
) {
  
  return partialHtmlDocument.startsWith(
    DOCTYPE_PREFIX + '<!--' + escapeBuildId(buildId) + '-->'
  )
}
