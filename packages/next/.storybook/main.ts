import type { StorybookConfig } from '@storybook/react-webpack5'
import { join, dirname, resolve } from 'path'
import { fileURLToPath } from 'url'


function getAbsolutePath(value: string): any {
  return dirname(require.resolve(join(value, 'package.json')))
}
import { createRequire } from 'module'
const require = createRequire(import.meta.url)

const config: StorybookConfig = {
  stories: ['../src/next-devtools/**/*.stories.tsx'],
  addons: [
    getAbsolutePath('@storybook/addon-webpack5-compiler-swc'),
    getAbsolutePath('@storybook/addon-essentials'),
    getAbsolutePath('@storybook/addon-interactions'),
    getAbsolutePath('@storybook/addon-a11y'),
  ],
  framework: {
    name: getAbsolutePath('@storybook/react-webpack5'),
    options: {
      builder: {
        useSWC: true,
      },
    },
  },
  swc: () => ({
    jsc: {
      transform: {
        react: {
          runtime: 'automatic',
        },
      },
    },
  }),
  webpackFinal: async (config) => {
    
    const cssRule = config.module?.rules?.find((rule) => {
      if (typeof rule !== 'object' || !rule) return false
      if ('test' in rule && rule.test instanceof RegExp) {
        return rule.test.test('.css')
      }
      return false
    })

    if (
      cssRule &&
      typeof cssRule === 'object' &&
      'use' in cssRule &&
      Array.isArray(cssRule.use)
    ) {
      
      const styleLoaderIndex = cssRule.use.findIndex((loader) => {
        if (typeof loader === 'string') return loader.includes('style-loader')
        if (typeof loader === 'object' && loader && 'loader' in loader) {
          return loader.loader?.includes('style-loader')
        }
        return false
      })

      if (styleLoaderIndex !== -1) {
        
        cssRule.use[styleLoaderIndex] = {
          loader: require.resolve('style-loader'),
          options: {
            injectType: 'styleTag',
            insert: resolve(
              dirname(fileURLToPath(import.meta.url)),
              '../src/build/webpack/loaders/devtool/devtool-style-inject.js'
            ),
          },
        }
      }
    }

    return config
  },
}

export default config
