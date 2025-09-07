

import { nextTestSetup } from 'e2e-utils'

const nextConfig = {
  productionBrowserSourceMaps: true,
}

describe.each([
  { dependencies: { sass: '1.54.0' }, nextConfig },
  {
    dependencies: { 'sass-embedded': '1.75.0' },
    nextConfig: {
      ...nextConfig,
      sassOptions: {
        implementation: 'sass-embedded',
      },
    },
  },
])('SCSS Support ($dependencies)', ({ dependencies, nextConfig }) => {
  const { next, isNextDev, skipped } = nextTestSetup({
    files: __dirname,
    
    
    skipDeployment: true,
    dependencies,
    nextConfig,
  })

  if (skipped) return 
  ;(isNextDev ? describe.skip : describe)('Production only', () => {
    describe('CSS Compilation and Prefixing', () => {
      it(`should've compiled and prefixed`, async () => {
        const $ = await next.render$('/')

        const cssSheet = $('link[rel="stylesheet"]')
        expect(cssSheet.length).toBe(1)

        const stylesheetUrl = cssSheet.attr('href')

        const cssContent = await next
          .fetch(stylesheetUrl)
          .then((res) => res.text())
        const cssContentWithoutSourceMap = cssContent
          .replace(/\/\*.*?\*\
          .trim()

        if (process.env.IS_TURBOPACK_TEST) {
          if (dependencies.sass) {
            expect(cssContentWithoutSourceMap).toMatchInlineSnapshot(
              `".redText ::placeholder{color:red}.flex-parsing{flex:0 0 calc(50% - var(--vertical-gutter))}"`
            )
          } else {
            expect(cssContentWithoutSourceMap).toMatchInlineSnapshot(
              `".redText ::placeholder{color:red}.flex-parsing{flex:0 0 calc(50% - var(--vertical-gutter))}"`
            )
          }
        } else {
          if (dependencies.sass) {
            expect(cssContentWithoutSourceMap).toMatchInlineSnapshot(
              `".redText ::placeholder{color:red}.flex-parsing{flex:0 0 calc(50% - var(--vertical-gutter))}"`
            )
          } else {
            expect(cssContentWithoutSourceMap).toMatchInlineSnapshot(
              `".redText ::placeholder{color:red}.flex-parsing{flex:0 0 calc(50% - var(--vertical-gutter))}"`
            )
          }
        }

        
        expect(cssContent).toMatch(/\/\*#\s*sourceMappingURL=(.+\.map)\s*\*\

        
        const sourceMapUrl = /\/\*#\s*sourceMappingURL=(.+\.map)\s*\*\
          cssContent
        )[1]

        const actualSourceMapUrl = stylesheetUrl.replace(/[^/]+$/, sourceMapUrl)
        const sourceMapContent = await next
          .fetch(actualSourceMapUrl)
          .then((res) => res.text())
        const sourceMapContentParsed = JSON.parse(sourceMapContent)
        
        delete sourceMapContentParsed.file
        delete sourceMapContentParsed.sources

        if (process.env.IS_TURBOPACK_TEST) {
          if (dependencies.sass) {
            expect(sourceMapContentParsed).toMatchInlineSnapshot(`
              {
                "mappings": "AAEE,iCAKF",
                "names": [],
                "sourcesContent": [
                  "$var: red;
              .redText {
                ::placeholder {
                  color: $var;
                }
              }

              .flex-parsing {
                flex: 0 0 calc(50% - var(--vertical-gutter));
              }
              ",
                ],
                "version": 3,
              }
            `)
          } else {
            expect(sourceMapContentParsed).toMatchInlineSnapshot(`
              {
                "mappings": "AAEE,iCAKF",
                "names": [],
                "sourcesContent": [
                  "$var: red;
              .redText {
                ::placeholder {
                  color: $var;
                }
              }

              .flex-parsing {
                flex: 0 0 calc(50% - var(--vertical-gutter));
              }
              ",
                ],
                "version": 3,
              }
            `)
          }
        } else {
          if (dependencies.sass) {
            expect(sourceMapContentParsed).toMatchInlineSnapshot(`
              {
                "ignoreList": [],
                "mappings": "AAEE,uBACE,SAHE,CAON,cACE,2CAAA",
                "names": [],
                "sourceRoot": "",
                "sourcesContent": [
                  "$var: red;
              .redText {
                ::placeholder {
                  color: $var;
                }
              }

              .flex-parsing {
                flex: 0 0 calc(50% - var(--vertical-gutter));
              }
              ",
                ],
                "version": 3,
              }
            `)
          } else {
            expect(sourceMapContentParsed).toMatchInlineSnapshot(`
              {
                "ignoreList": [],
                "mappings": "AAEE,uBACE,SAHE,CAON,cACE,2CAAA",
                "names": [],
                "sourceRoot": "",
                "sourcesContent": [
                  "$var: red;
              .redText {
                ::placeholder {
                  color: $var;
                }
              }

              .flex-parsing {
                flex: 0 0 calc(50% - var(--vertical-gutter));
              }
              ",
                ],
                "version": 3,
              }
            `)
          }
        }
      })
    })
  })
})
