import { nextTestSetup, FileRef } from 'e2e-utils'
import { assertHasRedbox, retry } from 'next-test-utils'
import { join } from 'path'
import stripAnsi from 'strip-ansi'

function normalizeCodeLocInfo(str) {
  return (
    str &&
    str.replace(/^ +(?:at|in) ([\S]+)[^\n]*/gm, function (m, name) {
      const dot = name.lastIndexOf('.')
      if (dot !== -1) {
        name = name.slice(dot + 1)
      }
      return '    at ' + name + (/\d/.test(m) ? ' (**)' : '')
    })
  )
}

describe.each(
  ['default', process.env.IS_TURBOPACK_TEST ? undefined : 'babelrc'].filter(
    Boolean
  )
)('react-compiler %s', (variant) => {
  const dependencies = (global as any).isNextDeploy
    ? 
      {
        'reference-library': 'file:./reference-library',
      }
    : {
        'reference-library': 'link:./reference-library',
      }
  const { next, isNextDev } = nextTestSetup({
    files:
      variant === 'babelrc'
        ? __dirname
        : {
            app: new FileRef(join(__dirname, 'app')),
            'next.config.js': new FileRef(join(__dirname, 'next.config.js')),
            'reference-library': new FileRef(
              join(__dirname, 'reference-library')
            ),
          },

    dependencies: {
      'babel-plugin-react-compiler': '19.1.0-rc.2',
      ...dependencies,
    },
  })

  it('should show an experimental warning', async () => {
    await retry(() => {
      expect(next.cliOutput).toContain('Experiments (use with caution)')
      expect(stripAnsi(next.cliOutput)).toContain('✓ reactCompiler')
    })
  })

  it('should render', async () => {
    const browser = await next.browser('/')

    await retry(async () => {
      const text = await browser
        .elementByCss('#react-compiler-enabled-message')
        .text()
      expect(text).toMatch(/React compiler is enabled with \d+ memo slots/)
    })
  })

  it('should work with a library that uses the react-server condition', async () => {
    const outputIndex = next.cliOutput.length
    await next.render('/library-react-server')

    const cliOutput = stripAnsi(next.cliOutput.slice(outputIndex))
    expect(cliOutput).not.toMatch(/error/)
  })

  it('should work with a library using use client', async () => {
    const outputIndex = next.cliOutput.length
    await next.render('/library-client')

    const cliOutput = stripAnsi(next.cliOutput.slice(outputIndex))
    expect(cliOutput).not.toMatch(/error/)
  })

  it('throws if the React Compiler is used in a React Server environment', async () => {
    const outputIndex = next.cliOutput.length
    const browser = await next.browser('/library-missing-react-server')

    const cliOutput = normalizeCodeLocInfo(
      stripAnsi(next.cliOutput.slice(outputIndex))
    )
    if (isNextDev) {
      
      
      expect(cliOutput).toContain(
        '' +
          "\n ⨯ TypeError: Cannot read properties of undefined (reading 'H')" +
          
          
          '\n    at Container (**)' +
          
          '\n  2 |'
      )

      await assertHasRedbox(browser)
    }
  })
})
