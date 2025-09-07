import type { JSX } from 'react'

declare module 'react-dom/server' {
  
  export type ResumeOptions = {
    nonce?: string
    signal?: AbortSignal
    onError?: (error: unknown) => string | undefined | void
    onPostpone?: (reason: string) => void
    unstable_externalRuntimeSrc?: string | BootstrapScriptDescriptor
  }

  export function resume(
    children: JSX.Element,
    postponedState: object,
    options?: ResumeOptions
  ): Promise<ReadableStream<Uint8Array>>

  
  export interface RenderToReadableStreamOptions {
    onPostpone?: (reason: string) => void
    unstable_externalRuntimeSrc?: string | BootstrapScriptDescriptor
    importMap?: {
      imports?: {
        [specifier: string]: string
      }
      scopes?: {
        [scope: string]: {
          [specifier: string]: string
        }
      }
    }
    formState?: unknown
    onHeaders?: (headers: Headers) => void
    maxHeadersLength?: number
  }
}

declare module 'react-dom/static' {
  
  export interface PrerenderOptions {
    onPostpone?: (reason: string) => void
    unstable_externalRuntimeSrc?: string | BootstrapScriptDescriptor
    importMap?: {
      imports?: {
        [specifier: string]: string
      }
      scopes?: {
        [scope: string]: {
          [specifier: string]: string
        }
      }
    }
    onHeaders?: (headers: Headers) => void
    maxHeadersLength?: number
  }

  interface PrerenderResult {
    postponed: object | null
  }
}
