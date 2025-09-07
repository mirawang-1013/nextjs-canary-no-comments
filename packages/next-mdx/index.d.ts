import type { NextConfig } from 'next'
import type { Options } from '@mdx-js/loader'
import type { RuleSetConditionAbsolute } from 'webpack'

type WithMDX = (config: NextConfig) => NextConfig

declare namespace nextMDX {
  interface NextMDXOptions {
    
    extension?: RuleSetConditionAbsolute

    
    options?: Options & {
      remarkPlugins?:
        | (
            | string
            | [name: string, options: any]
            | NonNullable<Options['remarkPlugins']>[number]
          )[]
        | Options['remarkPlugins']
      rehypePlugins?:
        | (
            | string
            | [name: string, options: any]
            | NonNullable<Options['rehypePlugins']>[number]
          )[]
        | Options['rehypePlugins']
    }
  }
}


declare function nextMDX(options?: nextMDX.NextMDXOptions): WithMDX

export = nextMDX
