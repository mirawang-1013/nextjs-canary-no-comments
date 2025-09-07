export const VALID_LOADERS = [
  'default',
  'imgix',
  'cloudinary',
  'akamai',
  'custom',
] as const

export type LoaderValue = (typeof VALID_LOADERS)[number]

export type ImageLoaderProps = {
  src: string
  width: number
  quality?: number
}

export type ImageLoaderPropsWithConfig = ImageLoaderProps & {
  config: Readonly<ImageConfig>
}

export type LocalPattern = {
  
  pathname?: string

  
  search?: string
}

export type RemotePattern = {
  
  protocol?: 'http' | 'https'

  
  hostname: string

  
  port?: string

  
  pathname?: string

  
  search?: string
}

type ImageFormat = 'image/avif' | 'image/webp'


export type ImageConfigComplete = {
  
  deviceSizes: number[]

  
  imageSizes: number[]

  
  loader: LoaderValue

  
  path: string

  
  loaderFile: string

  
  domains: string[]

  
  disableStaticImages: boolean

  
  minimumCacheTTL: number

  
  formats: ImageFormat[]

  
  dangerouslyAllowSVG: boolean

  
  contentSecurityPolicy: string

  
  contentDispositionType: 'inline' | 'attachment'

  
  remotePatterns: Array<URL | RemotePattern>

  
  localPatterns: LocalPattern[] | undefined

  
  qualities: number[] | undefined

  
  unoptimized: boolean
}

export type ImageConfig = Partial<ImageConfigComplete>

export const imageConfigDefault: ImageConfigComplete = {
  deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  path: '/_next/image',
  loader: 'default',
  loaderFile: '',
  domains: [],
  disableStaticImages: false,
  minimumCacheTTL: 60,
  formats: ['image/webp'],
  dangerouslyAllowSVG: false,
  contentSecurityPolicy: `script-src 'none'; frame-src 'none'; sandbox;`,
  contentDispositionType: 'attachment',
  localPatterns: undefined, 
  remotePatterns: [], 
  qualities: undefined, 
  unoptimized: false,
}
