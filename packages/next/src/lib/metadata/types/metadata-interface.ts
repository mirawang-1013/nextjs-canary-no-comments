

import type {
  AlternateURLs,
  Languages,
  ResolvedAlternateURLs,
} from './alternative-urls-types'
import type {
  AppleWebApp,
  AppLinks,
  Facebook,
  FormatDetection,
  ItunesApp,
  Pinterest,
  ResolvedAppleWebApp,
  ResolvedAppLinks,
  ResolvedFacebook,
  ResolvedPinterest,
  ViewportLayout,
} from './extra-types'
import type {
  DeprecatedMetadataFields,
  AbsoluteTemplateString,
  Author,
  ColorSchemeEnum,
  Icon,
  Icons,
  IconURL,
  ReferrerEnum,
  ResolvedIcons,
  ResolvedVerification,
  Robots,
  ResolvedRobots,
  TemplateString,
  Verification,
  ThemeColorDescriptor,
  Videos,
} from './metadata-types'
import type { Manifest as ManifestFile } from './manifest-types'
import type { OpenGraph, ResolvedOpenGraph } from './opengraph-types'
import type { ResolvedTwitterMetadata, Twitter } from './twitter-types'


interface Metadata extends DeprecatedMetadataFields {
  
  metadataBase?: null | URL | undefined

  
  title?: null | string | TemplateString | undefined

  
  description?: null | string | undefined

  
  

  
  applicationName?: null | string | undefined

  
  authors?: null | Author | Array<Author> | undefined

  
  generator?: null | string | undefined

  
  keywords?: null | string | Array<string> | undefined

  
  referrer?: null | ReferrerEnum | undefined

  
  themeColor?:
    | null
    | string
    | ThemeColorDescriptor
    | ThemeColorDescriptor[]
    | undefined

  
  colorScheme?: null | ColorSchemeEnum | undefined

  
  viewport?: null | string | ViewportLayout | undefined

  
  creator?: null | string | undefined

  
  publisher?: null | string | undefined

  

  
  robots?: null | string | Robots | undefined

  
  alternates?: null | AlternateURLs | undefined

  
  icons?: null | IconURL | Array<Icon> | Icons | undefined

  
  manifest?: null | string | URL | undefined

  
  openGraph?: null | OpenGraph | undefined

  
  twitter?: null | Twitter | undefined

  
  facebook?: null | Facebook | undefined

  
  pinterest?: null | Pinterest

  
  verification?: Verification | undefined

  
  appleWebApp?: null | boolean | AppleWebApp | undefined

  
  formatDetection?: null | FormatDetection | undefined

  
  itunes?: null | ItunesApp | undefined

  
  abstract?: null | string | undefined

  
  appLinks?: null | AppLinks | undefined

  
  archives?: null | string | Array<string> | undefined

  
  assets?: null | string | Array<string> | undefined

  
  bookmarks?: null | string | Array<string> | undefined

  
  pagination?: {
    previous?: null | string | URL | undefined
    next?: null | string | URL | undefined
  }

  
  category?: null | string | undefined

  
  classification?: null | string | undefined

  
  other?:
    | ({
        [name: string]: string | number | Array<string | number>
      } & DeprecatedMetadataFields)
    | undefined
}


interface ResolvedMetadata extends DeprecatedMetadataFields {
  
  
  metadataBase: null | URL

  
  title: null | AbsoluteTemplateString

  
  description: null | string

  
  
  applicationName: null | string
  authors: null | Array<Author>
  generator: null | string
  
  keywords: null | Array<string>
  referrer: null | ReferrerEnum
  
  themeColor: null | ThemeColorDescriptor[]
  
  colorScheme: null | ColorSchemeEnum
  
  viewport: null | string
  creator: null | string
  publisher: null | string

  
  robots: null | ResolvedRobots

  
  alternates: null | ResolvedAlternateURLs

  
  
  icons: null | ResolvedIcons

  openGraph: null | ResolvedOpenGraph

  manifest: null | string | URL

  twitter: null | ResolvedTwitterMetadata

  facebook: null | ResolvedFacebook

  pinterest: null | ResolvedPinterest

  
  verification: null | ResolvedVerification

  
  
  appleWebApp: null | ResolvedAppleWebApp

  
  
  
  formatDetection: null | FormatDetection

  
  itunes: null | ItunesApp

  
  
  
  
  abstract: null | string

  
  appLinks: null | ResolvedAppLinks

  
  archives: null | Array<string>
  assets: null | Array<string>
  bookmarks: null | Array<string> 
  pagination: {
    previous: null | string
    next: null | string
  }

  
  category: null | string
  classification: null | string
  other:
    | null
    | ({
        [name: string]: string | number | Array<string | number>
      } & DeprecatedMetadataFields)
}

type RobotsFile = {
  
  rules:
    | {
        userAgent?: string | string[] | undefined
        allow?: string | string[] | undefined
        disallow?: string | string[] | undefined
        crawlDelay?: number | undefined
      }
    
    | Array<{
        userAgent: string | string[]
        allow?: string | string[] | undefined
        disallow?: string | string[] | undefined
        crawlDelay?: number | undefined
      }>
  sitemap?: string | string[] | undefined
  host?: string | undefined
}

type SitemapFile = Array<{
  url: string
  lastModified?: string | Date | undefined
  changeFrequency?:
    | 'always'
    | 'hourly'
    | 'daily'
    | 'weekly'
    | 'monthly'
    | 'yearly'
    | 'never'
    | undefined
  priority?: number | undefined
  alternates?:
    | {
        languages?: Languages<string> | undefined
      }
    | undefined
  images?: string[] | undefined
  videos?: Videos[] | undefined
}>

type ResolvingMetadata = Promise<ResolvedMetadata>
declare namespace MetadataRoute {
  
  export type Robots = RobotsFile
  export type Sitemap = SitemapFile
  export type Manifest = ManifestFile
}


interface Viewport extends ViewportLayout {
  
  themeColor?:
    | null
    | string
    | ThemeColorDescriptor
    | ThemeColorDescriptor[]
    | undefined

  
  colorScheme?: null | ColorSchemeEnum | undefined
}

type ResolvingViewport = Promise<Viewport>

interface ResolvedViewport extends ViewportLayout {
  themeColor: null | ThemeColorDescriptor[]
  colorScheme: null | ColorSchemeEnum
}

export type {
  Metadata,
  ResolvedMetadata,
  ResolvingMetadata,
  MetadataRoute,
  Viewport,
  ResolvingViewport,
  ResolvedViewport,
}
