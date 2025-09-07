export function normalizedAssetPrefix(assetPrefix: string | undefined): string {
  
  const escapedAssetPrefix = assetPrefix?.replace(/^\/+|\/+$/g, '') || false

  
  
  if (!escapedAssetPrefix) {
    return ''
  }

  if (URL.canParse(escapedAssetPrefix)) {
    const url = new URL(escapedAssetPrefix).toString()
    return url.endsWith('/') ? url.slice(0, -1) : url
  }

  
  
  return `/${escapedAssetPrefix}`
}
