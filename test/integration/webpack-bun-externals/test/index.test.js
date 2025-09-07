

import fs from 'fs-extra'
import { nextBuild } from 'next-test-utils'
import { join } from 'path'

const appDir = join(__dirname, '../')

const IS_TURBOPACK = process.env.IS_TURBOPACK_TEST === '1'

;(IS_TURBOPACK ? describe.skip : describe)('Webpack - Bun Externals', () => {
  let buildResult

  beforeAll(async () => {
    buildResult = await nextBuild(appDir, [], {
      stdout: true,
      stderr: true,
    })
  })

  it('should successfully build with Bun module imports', () => {
    
    expect(buildResult.code).toBe(0)
  })

  it('should externalize Bun builtins in server bundles', async () => {
    
    const serverBundle = await fs.readFile(
      join(appDir, '.next/server/pages/index.js'),
      'utf8'
    )

    
    
    const bunModules = [
      'bun:ffi',
      'bun:jsc',
      'bun:sqlite',
      'bun:test',
      'bun:wrap',
      'bun',
    ]

    bunModules.forEach((mod) => {
      
      
      const escapedMod = mod.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      expect(serverBundle).toInclude(`require("${escapedMod}")`)
    })
  })

  it('should not bundle Bun module implementations', async () => {
    const serverBundle = await fs.readFile(
      join(appDir, '.next/server/pages/index.js'),
      'utf8'
    )

    
    expect(serverBundle).not.toContain('__webpack_require__.resolve("bun")')
  })
})
