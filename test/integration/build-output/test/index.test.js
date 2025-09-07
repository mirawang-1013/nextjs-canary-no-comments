

import { remove } from 'fs-extra'
import { nextBuild, File } from 'next-test-utils'
import { join } from 'path'
import { recursiveReadDir } from 'next/dist/lib/recursive-readdir'

const fixturesDir = join(__dirname, '..', 'fixtures')

const nextConfig = new File(join(fixturesDir, 'basic-app/next.config.js'))

describe('Build Output', () => {
  ;(process.env.TURBOPACK_DEV ? describe.skip : describe)(
    'production mode',
    () => {
      const configs = [{}, { gzipSize: false }]

      for (const experimental of configs) {
        describe(`Basic Application Output (experimental: ${JSON.stringify(
          experimental
        )})`, () => {
          let stdout
          const appDir = join(fixturesDir, 'basic-app')

          const hasExperimentalConfig = Object.keys(experimental).length > 0

          beforeAll(async () => {
            await remove(join(appDir, '.next'))
            if (hasExperimentalConfig) {
              nextConfig.write(
                `module.exports = { experimental: ${JSON.stringify(
                  experimental
                )} };`
              )
            }
            ;({ stdout } = await nextBuild(appDir, [], {
              stdout: true,
            }))
          })

          if (hasExperimentalConfig) {
            afterAll(async () => {
              nextConfig.delete()
            })
          }

          it('should not include internal pages', async () => {
            expect(stdout).toMatch(/\/ (.* )?\d{1,} k?B/)
            expect(stdout).toMatch(/\+ First Load JS shared by all [ 0-9.]* kB/)
            expect(stdout).toMatch(/ chunks\/.*\.js [ 0-9.]* kB/)
            expect(stdout).toMatch(/ chunks\/.*\.js [ 0-9. ]* kB/)

            expect(stdout).not.toContain(' /_document')
            expect(stdout).not.toContain(' /_app')
            expect(stdout).not.toContain(' /_error')
            expect(stdout).not.toContain('<buildId>')

            expect(stdout).toContain('○ /')
          })

          
          it.skip('should not deviate from snapshot', async () => {
            console.log(stdout)

            if (process.env.NEXT_PRIVATE_SKIP_SIZE_TESTS) {
              return
            }

            const parsePageSize = (page) =>
              stdout.match(
                new RegExp(` ${page} .*?((?:\\d|\\.){1,} (?:\\w{1,})) `)
              )[1]

            const parsePageFirstLoad = (page) =>
              stdout.match(
                new RegExp(
                  ` ${page} .*?(?:(?:\\d|\\.){1,}) .*? ((?:\\d|\\.){1,} (?:\\w{1,}))`
                )
              )[1]

            const parseSharedSize = (sharedPartName) => {
              const matches = stdout.match(
                new RegExp(
                  `${sharedPartName} .*? ((?:\\d|\\.){1,} (?:\\w{1,}))`
                )
              )

              if (!matches) {
                throw new Error(`Could not match ${sharedPartName}`)
              }

              return matches[1]
            }

            const indexSize = parsePageSize('/')
            const indexFirstLoad = parsePageFirstLoad('/')

            const err404Size = parsePageSize('/404')
            const err404FirstLoad = parsePageFirstLoad('/404')

            const sharedByAll = parseSharedSize('shared by all')
            const _appSize = parseSharedSize('_app-.*?\\.js')
            const webpackSize = parseSharedSize('webpack-.*?\\.js')
            const mainSize = parseSharedSize('main-.*?\\.js')
            const frameworkSize = parseSharedSize('framework-.*?\\.js')

            for (const size of [
              indexSize,
              indexFirstLoad,
              err404Size,
              err404FirstLoad,
              sharedByAll,
              _appSize,
              webpackSize,
              mainSize,
              frameworkSize,
            ]) {
              expect(parseFloat(size)).toBeGreaterThan(0)
            }

            

            
            
            
            
            expect(indexSize.endsWith('B')).toBe(true)

            
            expect(indexFirstLoad.endsWith('kB')).toBe(true)

            
            expect(err404Size.endsWith('B')).toBe(true)

            
            expect(err404FirstLoad.endsWith('kB')).toBe(true)

            
            expect(sharedByAll.endsWith('kB')).toBe(true)

            
            
            
            
            expect(_appSize.endsWith('kB') || _appSize.endsWith(' B')).toBe(
              true
            )

            
            
            
            
            expect(
              webpackSize.endsWith('kB') || webpackSize.endsWith(' B')
            ).toBe(true)

            
            expect(mainSize.endsWith('kB')).toBe(true)

            
            expect(frameworkSize.endsWith('kB')).toBe(true)
          })

          it('should print duration when rendering or get static props takes long', () => {
            const matches = stdout.match(
              / \/slow-static\/.+\/.+(?: \(\d+ ms\))?| \[\+\d+ more paths\]/g
            )

            for (const check of [
              
              expect.stringMatching(
                /\/\[propsDuration\]\/\[renderDuration\] \(\d+ ms\)/
              ),
              
              expect.stringMatching(/\/2000\/10 \(\d+ ms\)$/),
              expect.stringMatching(/\/10\/1000 \(\d+ ms\)$/),
              expect.stringMatching(/\/300\/10 \(\d+ ms\)$/),
              
              ' [+2 more paths]',
            ]) {
              
              
              
              expect(matches).toContainEqual(check)
            }
          })

          it('should not emit extracted comments', async () => {
            const files = await recursiveReadDir(join(appDir, '.next'), {
              pathnameFilter: (f) => /\.txt|\.LICENSE\./.test(f),
            })
            expect(files).toEqual([])
          })
        })
      }

      describe('Custom App Output', () => {
        const appDir = join(fixturesDir, 'with-app')

        beforeAll(async () => {
          await remove(join(appDir, '.next'))
        })

        it('should not include custom error', async () => {
          const { stdout } = await nextBuild(appDir, [], {
            stdout: true,
          })

          expect(stdout).toMatch(/\/ (.* )?\d{1,} k?B/)
          expect(stdout).toMatch(/\/_app (.* )?\d{1,} k?B/)
          expect(stdout).toMatch(/\+ First Load JS shared by all \s*[0-9.]+ kB/)
          expect(stdout).toMatch(/ chunks\/.*\.js \s*[0-9.]+ kB/)

          expect(stdout).not.toContain(' /_document')
          expect(stdout).not.toContain(' /_error')
          expect(stdout).not.toContain('<buildId>')

          expect(stdout).toContain(' /_app')
          expect(stdout).toContain('○ /')
        })
      })

      
      ;(process.env.IS_TURBOPACK_TEST ? describe.skip : describe)(
        'With AMP Output',
        () => {
          const appDir = join(fixturesDir, 'with-amp')

          beforeAll(async () => {
            await remove(join(appDir, '.next'))
          })

          it('should not include custom error', async () => {
            const { stdout } = await nextBuild(appDir, [], {
              stdout: true,
            })

            expect(stdout).toMatch(/\/ (.* )?[0-9.]+ k?B \s*[0-9.]+ kB/)
            expect(stdout).toMatch(/\/amp (.* )?AMP/)
            expect(stdout).toMatch(/\/hybrid (.* )?[0-9.]+ k?B/)
            expect(stdout).toMatch(
              /\+ First Load JS shared by all \s*[0-9.]+ kB/
            )
            expect(stdout).toMatch(/ chunks\/.*\.js \s*[0-9.]+ kB/)

            expect(stdout).not.toContain(' /_document')
            expect(stdout).not.toContain(' /_error')
            expect(stdout).not.toContain('<buildId>')

            expect(stdout).toContain('○ /')
          })
        }
      )

      describe('Custom Error Output', () => {
        const appDir = join(fixturesDir, 'with-error')

        beforeAll(async () => {
          await remove(join(appDir, '.next'))
        })

        it('should not include custom app', async () => {
          const { stdout } = await nextBuild(appDir, [], {
            stdout: true,
          })

          expect(stdout).toMatch(/\/ (.* )?\d{1,} k?B/)
          expect(stdout).toMatch(/ƒ \/404 (.* )?\d{1,} k?B/)
          expect(stdout).toMatch(/\+ First Load JS shared by all [ 0-9.]* kB/)
          expect(stdout).toMatch(/ chunks\/.*\.js [ 0-9.]* kB/)

          expect(stdout).not.toContain(' /_document')
          expect(stdout).not.toContain(' /_app')
          expect(stdout).not.toContain('<buildId>')

          expect(stdout).not.toContain(' /_error')
          expect(stdout).toContain('○ /')
        })
      })

      describe('Custom Static Error Output', () => {
        const appDir = join(fixturesDir, 'with-error-static')

        beforeAll(async () => {
          await remove(join(appDir, '.next'))
        })

        it('should not specify /404 as lambda when static', async () => {
          const { stdout } = await nextBuild(appDir, [], {
            stdout: true,
          })
          expect(stdout).toContain('○ /404')
          expect(stdout).not.toContain('ƒ /_error')
          expect(stdout).not.toContain('<buildId>')
        })
      })

      describe('With Parallel Routes', () => {
        it('should not have duplicate paths that resolve to the same route', async () => {
          const appDir = join(fixturesDir, 'with-parallel-routes')

          const { stdout } = await nextBuild(appDir, [], {
            stdout: true,
          })

          expect(stdout.match(/○ \/root-page /g).length).toBe(1)
        })
      })
    }
  )
})
