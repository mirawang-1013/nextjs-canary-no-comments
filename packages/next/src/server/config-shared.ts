import os from 'os'
import type { webpack } from 'next/dist/compiled/webpack/webpack'
import type {
  Header,
  Redirect,
  Rewrite,
  RouteHas,
} from '../lib/load-custom-routes'
import { imageConfigDefault } from '../shared/lib/image-config'
import type {
  ImageConfig,
  ImageConfigComplete,
} from '../shared/lib/image-config'
import type { SubresourceIntegrityAlgorithm } from '../build/webpack/plugins/subresource-integrity-plugin'
import type { WEB_VITALS } from '../shared/lib/utils'
import type { NextParsedUrlQuery } from './request-meta'
import type { SizeLimit } from '../types'
import type { SupportedTestRunners } from '../cli/next-test'
import type { ExperimentalPPRConfig } from './lib/experimental/ppr'
import { INFINITE_CACHE } from '../lib/constants'
import type {
  ManifestRewriteRoute,
  ManifestHeaderRoute,
  ManifestRedirectRoute,
  ManifestRoute,
} from '../build'
import { isStableBuild } from '../shared/lib/canary-only'
import type { RenderingMode } from '../build/rendering-mode'
import type { Revalidate } from './lib/cache-control'
import type { AdapterOutputType } from '../shared/lib/constants'
import type { MiddlewareMatcher } from '../build/analysis/get-page-static-info'
import type { FallbackRouteParam } from '../build/static-paths/types'

export type NextConfigComplete = Required<NextConfig> & {
  images: Required<ImageConfigComplete>
  typescript: Required<TypeScriptConfig>
  configOrigin?: string
  configFile?: string
  configFileName: string
  
  
  htmlLimitedBots: string | undefined
  experimental: Omit<ExperimentalConfig, 'turbo'>
}

export type AdapterOutputs = Array<{
  
  id: string
  
  pathname: string
  
  runtime?: 'nodejs' | 'edge'
  
  config?: {
    
    maxDuration?: number
    
    preferredRegion?: string | string[]

    
    allowQuery?: string[]
    
    allowHeader?: string[]
    
    bypassFor?: RouteHas[]
    
    renderingMode?: RenderingMode

    
    matchers?: MiddlewareMatcher[]

    
    bypassToken?: string

    
    postponed?: string
  }
  
  parentOutputId?: string
  
  fallback?: {
    
    filePath: string
    
    initialStatus?: number
    
    initialHeaders?: Record<string, string | string[]>
    
    initialExpiration?: number
    
    initialRevalidate?: Revalidate
  }
  
  assets?: Record<string, string>
  
  filePath?: string
  
  type: AdapterOutputType
}>

export interface NextAdapter {
  name: string
  modifyConfig?: (
    config: NextConfigComplete
  ) => Promise<NextConfigComplete> | NextConfigComplete
  onBuildComplete?: (ctx: {
    routes: {
      headers: Array<ManifestHeaderRoute>
      redirects: Array<ManifestRedirectRoute>
      rewrites: {
        beforeFiles: Array<ManifestRewriteRoute>
        afterFiles: Array<ManifestRewriteRoute>
        fallback: Array<ManifestRewriteRoute>
      }
      dynamicRoutes: ReadonlyArray<ManifestRoute>
    }
    outputs: AdapterOutputs
  }) => Promise<void> | void
}

export type I18NDomains = readonly DomainLocale[]

export interface I18NConfig {
  defaultLocale: string
  domains?: I18NDomains
  localeDetection?: false
  locales: readonly string[]
}

export interface DomainLocale {
  defaultLocale: string
  domain: string
  http?: true
  locales?: readonly string[]
}

export interface ESLintConfig {
  
  dirs?: string[]
  
  ignoreDuringBuilds?: boolean
}

export interface TypeScriptConfig {
  
  ignoreBuildErrors?: boolean
  
  tsconfigPath?: string
}

export interface EmotionConfig {
  sourceMap?: boolean
  autoLabel?: 'dev-only' | 'always' | 'never'
  labelFormat?: string
  importMap?: {
    [importName: string]: {
      [exportName: string]: {
        canonicalImport?: [string, string]
        styledBaseImport?: [string, string]
      }
    }
  }
}

export interface StyledComponentsConfig {
  
  displayName?: boolean
  topLevelImportPaths?: string[]
  ssr?: boolean
  fileName?: boolean
  meaninglessFileNames?: string[]
  minify?: boolean
  transpileTemplateLiterals?: boolean
  namespace?: string
  pure?: boolean
  cssProp?: boolean
}

type JSONValue =
  | string
  | number
  | boolean
  | JSONValue[]
  | { [k: string]: JSONValue }

export type TurbopackLoaderItem =
  | string
  | {
      loader: string
      
      options?: Record<string, JSONValue>
    }

export type TurbopackLoaderBuiltinCondition =
  | 'default'
  | 'browser'
  | 'foreign'
  | 'development'
  | 'production'
  | 'node'
  | 'edge-light'

export type TurbopackRuleCondition =
  | { all: TurbopackRuleCondition[] }
  | { any: TurbopackRuleCondition[] }
  | { not: TurbopackRuleCondition }
  | TurbopackLoaderBuiltinCondition
  | {
      path?: string | RegExp
      content?: RegExp
    }

export type TurbopackRuleConfigItem = {
  loaders: TurbopackLoaderItem[]
  as?: string
  condition?: TurbopackRuleCondition
}


export type TurbopackRuleConfigCollection =
  | TurbopackRuleConfigItem
  | (TurbopackLoaderItem | TurbopackRuleConfigItem)[]

export interface TurbopackOptions {
  
  resolveAlias?: Record<
    string,
    string | string[] | Record<string, string | string[]>
  >

  
  resolveExtensions?: string[]

  
  rules?: Record<string, TurbopackRuleConfigCollection>

  
  conditions?: Record<`#${string}`, TurbopackRuleCondition>

  
  moduleIds?: 'named' | 'deterministic'

  
  root?: string
}

export interface DeprecatedExperimentalTurboOptions extends TurbopackOptions {
  
  loaders?: Record<string, TurbopackLoaderItem[]>

  
  memoryLimit?: number

  
  minify?: boolean

  
  treeShaking?: boolean

  
  sourceMaps?: boolean
}

export interface WebpackConfigContext {
  
  dir: string
  
  dev: boolean
  
  isServer: boolean
  
  buildId: string
  
  config: NextConfigComplete
  
  defaultLoaders: {
    
    babel: any
  }
  
  totalPages: number
  
  webpack: any
  
  nextRuntime?: 'nodejs' | 'edge'
}

export interface NextJsWebpackConfig {
  (
    
    config: any,
    context: WebpackConfigContext
  ): any
}


export interface ReactCompilerOptions {
  compilationMode?: 'infer' | 'annotation' | 'all'
  panicThreshold?: 'ALL_ERRORS' | 'CRITICAL_ERRORS' | 'NONE'
}

export interface IncomingRequestLoggingConfig {
  
  ignore?: RegExp[]
}

export interface LoggingConfig {
  fetches?: {
    fullUrl?: boolean
    
    hmrRefreshes?: boolean
  }

  
  incomingRequests?: boolean | IncomingRequestLoggingConfig
}

export interface ExperimentalConfig {
  adapterPath?: string
  useSkewCookie?: boolean
  cacheHandlers?: {
    default?: string
    remote?: string
    static?: string
    [handlerName: string]: string | undefined
  }
  multiZoneDraftMode?: boolean
  appNavFailHandling?: boolean
  prerenderEarlyExit?: boolean
  linkNoTouchStart?: boolean
  caseSensitiveRoutes?: boolean
  clientSegmentCache?: boolean | 'client-only'

  
  rdcForNavigations?: boolean
  clientParamParsing?: boolean

  
  clientParamParsingOrigins?: string[]
  dynamicOnHover?: boolean
  preloadEntriesOnStart?: boolean
  clientRouterFilter?: boolean
  clientRouterFilterRedirects?: boolean
  
  staleTimes?: {
    dynamic?: number
    static?: number
  }
  cacheLife?: {
    [profile: string]: {
      
      stale?: number
      
      
      revalidate?: number
      
      
      
      expire?: number
    }
  }
  
  
  
  clientRouterFilterAllowedRate?: number
  externalMiddlewareRewritesResolve?: boolean
  extensionAlias?: Record<string, any>
  allowedRevalidateHeaderKeys?: string[]
  fetchCacheKeyPrefix?: string
  imgOptConcurrency?: number | null
  imgOptTimeoutInSeconds?: number
  imgOptMaxInputPixels?: number
  imgOptSequentialRead?: boolean | null
  imgOptSkipMetadata?: boolean | null
  optimisticClientCache?: boolean
  
  expireTime?: number
  middlewarePrefetch?: 'strict' | 'flexible'
  manualClientBasePath?: boolean
  
  cssChunking?: boolean | 'strict'
  disablePostcssPresetEnv?: boolean
  cpus?: number
  memoryBasedWorkersCount?: boolean
  proxyTimeout?: number
  isrFlushToDisk?: boolean
  workerThreads?: boolean
  
  
  
  optimizeCss?: boolean | Record<string, unknown>
  nextScriptWorkers?: boolean
  scrollRestoration?: boolean
  externalDir?: boolean
  
  amp?: {
    optimizer?: any
    validator?: string
    skipValidation?: boolean
  }
  disableOptimizedLoading?: boolean
  gzipSize?: boolean
  craCompat?: boolean
  esmExternals?: boolean | 'loose'
  fullySpecified?: boolean
  urlImports?: NonNullable<webpack.Configuration['experiments']>['buildHttp']
  swcTraceProfiling?: boolean
  forceSwcTransforms?: boolean

  swcPlugins?: Array<[string, Record<string, unknown>]>
  largePageDataBytes?: number
  
  fallbackNodePolyfills?: false
  sri?: {
    algorithm?: SubresourceIntegrityAlgorithm
  }

  webVitalsAttribution?: Array<(typeof WEB_VITALS)[number]>

  
  optimizePackageImports?: string[]

  
  optimizeServerReact?: boolean

  
  turbo?: DeprecatedExperimentalTurboOptions

  
  turbopackMemoryLimit?: number

  
  turbopackMinify?: boolean

  
  turbopackScopeHoisting?: boolean

  
  turbopackPersistentCaching?: boolean

  
  turbopackSourceMaps?: boolean

  
  turbopackTreeShaking?: boolean

  
  turbopackRemoveUnusedExports?: boolean

  
  turbopackUseSystemTlsCerts?: boolean

  
  turbopackUseBuiltinBabel?: boolean

  
  turbopackUseBuiltinSass?: boolean

  
  mdxRs?:
    | boolean
    | {
        development?: boolean
        jsx?: boolean
        jsxRuntime?: string
        jsxImportSource?: string
        providerImportSource?: string
        mdxType?: 'gfm' | 'commonmark'
      }

  
  typedRoutes?: boolean

  
  typedEnv?: boolean

  
  parallelServerCompiles?: boolean

  
  parallelServerBuildTraces?: boolean

  
  webpackBuildWorker?: boolean

  
  webpackMemoryOptimizations?: boolean

  
  clientTraceMetadata?: string[]

  
  ppr?: ExperimentalPPRConfig

  
  taint?: boolean

  
  routerBFCache?: boolean

  
  removeUncaughtErrorAndRejectionListeners?: boolean

  
  validateRSCRequestHeaders?: boolean

  serverActions?: {
    
    bodySizeLimit?: SizeLimit

    
    allowedOrigins?: string[]
  }

  
  serverMinification?: boolean

  
  enablePrerenderSourceMaps?: boolean

  
  serverSourceMaps?: boolean

  
  trustHostHeader?: boolean
  
  isExperimentalCompile?: boolean

  useWasmBinary?: boolean

  
  useLightningcss?: boolean

  
  viewTransition?: boolean

  
  testProxy?: boolean

  
  defaultTestRunner?: SupportedTestRunners
  
  allowDevelopmentBuild?: true
  
  bundlePagesExternals?: boolean
  
  serverComponentsExternalPackages?: string[]
  
  reactCompiler?: boolean | ReactCompilerOptions

  
  staticGenerationRetryCount?: number

  
  staticGenerationMaxConcurrency?: number

  
  staticGenerationMinPagesPerWorker?: number

  
  serverComponentsHmrCache?: boolean

  
  cacheComponents?: boolean

  
  dynamicIO?: boolean

  
  inlineCss?: boolean

  
  
  authInterrupts?: boolean

  
  useCache?: boolean

  
  slowModuleDetection?: {
    
    buildTimeThresholdMs: number
  }

  
  globalNotFound?: boolean

  
  devtoolSegmentExplorer?: boolean

  
  browserDebugInfoInTerminal?:
    | boolean
    | {
        
        depthLimit?: number

        
        edgeLimit?: number
        
        showSourceLocation?: boolean
      }

  
  optimizeRouterScrolling?: boolean

  
  rootParams?: boolean
}

export type ExportPathMap = {
  [path: string]: {
    page: string
    query?: NextParsedUrlQuery

    
    _pagesFallback?: boolean

    
    _locale?: string

    
    _ssgPath?: string

    
    _fallbackRouteParams?: readonly FallbackRouteParam[]

    
    _isAppDir?: boolean

    
    _isDynamicError?: boolean

    
    _isRoutePPREnabled?: boolean

    
    _allowEmptyStaticShell?: boolean
  }
}


export interface NextConfig extends Record<string, any> {
  allowedDevOrigins?: string[]

  exportPathMap?: (
    defaultMap: ExportPathMap,
    ctx: {
      dev: boolean
      dir: string
      outDir: string | null
      distDir: string
      buildId: string
    }
  ) => Promise<ExportPathMap> | ExportPathMap

  
  i18n?: I18NConfig | null

  
  eslint?: ESLintConfig

  
  typescript?: TypeScriptConfig

  
  typedRoutes?: boolean

  
  headers?: () => Promise<Header[]>

  
  rewrites?: () => Promise<
    | Rewrite[]
    | {
        beforeFiles?: Rewrite[]
        afterFiles?: Rewrite[]
        fallback?: Rewrite[]
      }
  >

  
  redirects?: () => Promise<Redirect[]>

  
  excludeDefaultMomentLocales?: boolean

  
  webpack?: NextJsWebpackConfig | null

  
  trailingSlash?: boolean

  
  env?: Record<string, string | undefined>

  
  distDir?: string

  
  cleanDistDir?: boolean

  
  assetPrefix?: string

  
  cacheHandler?: string | undefined

  
  cacheMaxMemorySize?: number

  
  useFileSystemPublicRoutes?: boolean

  
  generateBuildId?: () => string | null | Promise<string | null>

  
  generateEtags?: boolean

  
  pageExtensions?: string[]

  
  compress?: boolean

  
  poweredByHeader?: boolean

  
  images?: ImageConfig

  
  devIndicators?:
    | false
    | {
        
        position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
      }

  
  onDemandEntries?: {
    
    maxInactiveAge?: number
    
    pagesBufferLength?: number
  }

  
  amp?: {
    canonicalBase?: string
  }

  
  deploymentId?: string

  
  basePath?: string

  
  sassOptions?: {
    implementation?: string
    [key: string]: any
  }

  
  productionBrowserSourceMaps?: boolean

  
  reactProductionProfiling?: boolean

  
  reactStrictMode?: boolean | null

  
  reactMaxHeadersLength?: number

  
  publicRuntimeConfig?: { [key: string]: any }

  
  serverRuntimeConfig?: { [key: string]: any }

  
  httpAgentOptions?: { keepAlive?: boolean }

  
  staticPageGenerationTimeout?: number

  
  crossOrigin?: 'anonymous' | 'use-credentials'

  
  compiler?: {
    reactRemoveProperties?:
      | boolean
      | {
          properties?: string[]
        }
    relay?: {
      src: string
      artifactDirectory?: string
      language?: 'typescript' | 'javascript' | 'flow'
      eagerEsModules?: boolean
    }
    removeConsole?:
      | boolean
      | {
          exclude?: string[]
        }
    styledComponents?: boolean | StyledComponentsConfig
    emotion?: boolean | EmotionConfig

    styledJsx?:
      | boolean
      | {
          useLightningcss?: boolean
        }

    
    define?: Record<string, string>

    
    defineServer?: Record<string, string>

    
    runAfterProductionCompile?: (metadata: {
      
      projectDir: string
      
      distDir: string
    }) => Promise<void>
  }

  
  output?: 'standalone' | 'export'

  
  transpilePackages?: string[]

  
  turbopack?: TurbopackOptions

  skipMiddlewareUrlNormalize?: boolean

  skipTrailingSlashRedirect?: boolean

  modularizeImports?: Record<
    string,
    {
      transform: string | Record<string, string>
      preventFullImport?: boolean
      skipDefaultConversion?: boolean
    }
  >

  
  logging?: LoggingConfig | false

  
  expireTime?: number

  
  experimental?: ExperimentalConfig

  
  bundlePagesRouterDependencies?: boolean

  
  serverExternalPackages?: string[]

  
  outputFileTracingRoot?: string

  
  outputFileTracingExcludes?: Record<string, string[]>

  
  outputFileTracingIncludes?: Record<string, string[]>

  watchOptions?: {
    pollIntervalMs?: number
  }

  
  htmlLimitedBots?: RegExp
}

export const defaultConfig = Object.freeze({
  env: {},
  webpack: null,
  eslint: {
    ignoreDuringBuilds: false,
  },
  typescript: {
    ignoreBuildErrors: false,
    tsconfigPath: 'tsconfig.json',
  },
  typedRoutes: false,
  distDir: '.next',
  cleanDistDir: true,
  assetPrefix: '',
  cacheHandler: process.env.NEXT_CACHE_HANDLER_PATH,
  
  cacheMaxMemorySize: 50 * 1024 * 1024,
  configOrigin: 'default',
  useFileSystemPublicRoutes: true,
  generateBuildId: () => null,
  generateEtags: true,
  pageExtensions: ['tsx', 'ts', 'jsx', 'js'],
  poweredByHeader: true,
  compress: true,
  images: imageConfigDefault,
  devIndicators: {
    position: 'bottom-left',
  },
  onDemandEntries: {
    maxInactiveAge: 60 * 1000,
    pagesBufferLength: 5,
  },
  amp: {
    canonicalBase: '',
  },
  basePath: '',
  sassOptions: {},
  trailingSlash: false,
  i18n: null,
  productionBrowserSourceMaps: false,
  excludeDefaultMomentLocales: true,
  serverRuntimeConfig: {},
  publicRuntimeConfig: {},
  reactProductionProfiling: false,
  reactStrictMode: null,
  reactMaxHeadersLength: 6000,
  httpAgentOptions: {
    keepAlive: true,
  },
  logging: {},
  compiler: {},
  expireTime: process.env.NEXT_PRIVATE_CDN_CONSUMED_SWR_CACHE_CONTROL
    ? undefined
    : 31536000, 
  staticPageGenerationTimeout: 60,
  output: !!process.env.NEXT_PRIVATE_STANDALONE ? 'standalone' : undefined,
  modularizeImports: undefined,
  outputFileTracingRoot: process.env.NEXT_PRIVATE_OUTPUT_TRACE_ROOT || '',
  allowedDevOrigins: undefined,
  experimental: {
    adapterPath: process.env.NEXT_ADAPTER_PATH || undefined,
    useSkewCookie: false,
    cacheLife: {
      default: {
        stale: undefined, 
        revalidate: 60 * 15, 
        expire: INFINITE_CACHE,
      },
      seconds: {
        stale: 30, 
        revalidate: 1, 
        expire: 60, 
      },
      minutes: {
        stale: 60 * 5, 
        revalidate: 60, 
        expire: 60 * 60, 
      },
      hours: {
        stale: 60 * 5, 
        revalidate: 60 * 60, 
        expire: 60 * 60 * 24, 
      },
      days: {
        stale: 60 * 5, 
        revalidate: 60 * 60 * 24, 
        expire: 60 * 60 * 24 * 7, 
      },
      weeks: {
        stale: 60 * 5, 
        revalidate: 60 * 60 * 24 * 7, 
        expire: 60 * 60 * 24 * 30, 
      },
      max: {
        stale: 60 * 5, 
        revalidate: 60 * 60 * 24 * 30, 
        expire: INFINITE_CACHE, 
      },
    },
    cacheHandlers: {
      default: process.env.NEXT_DEFAULT_CACHE_HANDLER_PATH,
      remote: process.env.NEXT_REMOTE_CACHE_HANDLER_PATH,
      static: process.env.NEXT_STATIC_CACHE_HANDLER_PATH,
    },
    cssChunking: true,
    multiZoneDraftMode: false,
    appNavFailHandling: false,
    prerenderEarlyExit: true,
    serverMinification: true,
    
    enablePrerenderSourceMaps: undefined,
    serverSourceMaps: false,
    linkNoTouchStart: false,
    caseSensitiveRoutes: false,
    clientSegmentCache: false,
    rdcForNavigations: false,
    clientParamParsing: false,
    clientParamParsingOrigins: undefined,
    dynamicOnHover: false,
    preloadEntriesOnStart: true,
    clientRouterFilter: true,
    clientRouterFilterRedirects: false,
    fetchCacheKeyPrefix: '',
    middlewarePrefetch: 'flexible',
    optimisticClientCache: true,
    manualClientBasePath: false,
    cpus: Math.max(
      1,
      (Number(process.env.CIRCLE_NODE_TOTAL) ||
        (os.cpus() || { length: 1 }).length) - 1
    ),
    memoryBasedWorkersCount: false,
    imgOptConcurrency: null,
    imgOptTimeoutInSeconds: 7,
    imgOptMaxInputPixels: 268_402_689, 
    imgOptSequentialRead: null,
    imgOptSkipMetadata: null,
    isrFlushToDisk: true,
    workerThreads: false,
    proxyTimeout: undefined,
    optimizeCss: false,
    nextScriptWorkers: false,
    scrollRestoration: false,
    externalDir: false,
    disableOptimizedLoading: false,
    gzipSize: true,
    craCompat: false,
    esmExternals: true,
    fullySpecified: false,
    swcTraceProfiling: false,
    forceSwcTransforms: false,
    swcPlugins: undefined,
    largePageDataBytes: 128 * 1000, 
    disablePostcssPresetEnv: undefined,
    amp: undefined,
    urlImports: undefined,
    turbo: undefined,
    typedEnv: false,
    clientTraceMetadata: undefined,
    parallelServerCompiles: false,
    parallelServerBuildTraces: false,
    ppr: false,
    authInterrupts: false,
    webpackBuildWorker: undefined,
    webpackMemoryOptimizations: false,
    optimizeServerReact: true,
    viewTransition: false,
    routerBFCache: false,
    removeUncaughtErrorAndRejectionListeners: false,
    validateRSCRequestHeaders: !!(
      process.env.__NEXT_TEST_MODE || !isStableBuild()
    ),
    staleTimes: {
      dynamic: 0,
      static: 300,
    },
    allowDevelopmentBuild: undefined,
    reactCompiler: undefined,
    staticGenerationRetryCount: undefined,
    serverComponentsHmrCache: true,
    staticGenerationMaxConcurrency: 8,
    staticGenerationMinPagesPerWorker: 25,
    cacheComponents: false,
    inlineCss: false,
    useCache: undefined,
    slowModuleDetection: undefined,
    globalNotFound: false,
    devtoolSegmentExplorer: true,
    browserDebugInfoInTerminal: false,
    optimizeRouterScrolling: false,
  },
  htmlLimitedBots: undefined,
  bundlePagesRouterDependencies: false,
} satisfies NextConfig)

export async function normalizeConfig(phase: string, config: any) {
  if (typeof config === 'function') {
    config = config(phase, { defaultConfig })
  }
  
  return await config
}
