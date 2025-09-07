import { nextTestSetup } from 'e2e-utils'
import { join } from 'path'
import { createSandbox } from 'development-sandbox'
import { outdent } from 'outdent'
import { retry } from '../../../lib/next-test-utils'

describe('app-root-param-getters - multiple roots', () => {
  const { next, isNextDev, isTurbopack } = nextTestSetup({
    files: join(__dirname, 'fixtures', 'multiple-roots'),
  })

  it('should have root params on dashboard pages', async () => {
    const $ = await next.render$('/dashboard/1')
    expect($('body').text()).toContain('Dashboard Root')
    expect($('p').text()).toBe(`hello world ${JSON.stringify({ id: '1' })}`)
  })

  it('should not have root params on marketing pages', async () => {
    const $ = await next.render$('/landing')
    expect($('body').text()).toContain('Marketing Root')
    expect($('p').text()).toBe('hello world {}')
  })

  if (isNextDev) {
    it('should add getters when new root layouts are added or renamed', async () => {
      
      
      await using sandbox = await createSandbox(next, undefined, `/dashboard/1`)
      const { browser, session } = sandbox

      expect(await browser.elementByCss('p').text()).toBe(
        `hello world ${JSON.stringify({ id: '1' })}`
      )

      
      
      const newRootLayoutFiles = new Map([
        [
          'app/new-root/[stuff]/layout.tsx',
          outdent`
            export default function Root({ children }) {
              return (
                <html>
                  <body>{children}</body>
                </html>
              )
            }
          `,
        ],
        [
          'app/new-root/[stuff]/page.tsx',
          
          
          outdent`
            import { id, stuff } from 'next/root-params'
            export default async function Page() {
              return (
                <p>hello new root: {JSON.stringify({ id: await id(), stuff: await stuff() })}</p>
              )
            }

            export async function generateStaticParams() {
              return [{ stuff: '123' }]
            }
          `,
        ],
      ])
      for (const [filePath, fileContent] of newRootLayoutFiles) {
        await session.write(filePath, fileContent)
      }

      
      await retry(async () => {
        const params = { stuff: '123' }
        await browser.get(new URL(`/new-root/${params.stuff}`, next.url).href)
        expect(await browser.elementByCss('p').text()).toBe(
          `hello new root: ${JSON.stringify(params)}`
        )
      })

      
      
      if (isTurbopack) {
        
        
        
        
        
        
        return
      }
      await session.renameFolder(
        'app/new-root/[stuff]',
        'app/new-root/[things]'
      )

      
      await retry(() => {
        expect(next.cliOutput).toContain(
          isTurbopack
            ? `Export stuff doesn't exist in target module`
            : `Attempted import error: 'stuff' is not exported from 'next/root-params' (imported as 'stuff').`
        )
      })

      
      await session.write(
        'app/new-root/[things]/page.tsx',
        outdent`
            import { id, things } from 'next/root-params'
            export default async function Page() {
              return (
                <p>hello new root: {JSON.stringify({ id: await id(), things: await things() })}</p>
              )
            }

            export async function generateStaticParams() {
              return [{ things: '123' }]
            }
          `
      )

      
      await retry(async () => {
        const params = { things: '123' }
        await browser.get(new URL(`/new-root/${params.things}`, next.url).href)
        expect(await browser.elementByCss('p').text()).toBe(
          `hello new root: ${JSON.stringify(params)}`
        )
      })
    })
  }
})
