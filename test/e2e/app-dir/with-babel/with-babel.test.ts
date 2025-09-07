import { nextTestSetup } from 'e2e-utils'


;(process.env.IS_TURBOPACK_TEST ? describe.skip : describe)(
  'with babel',
  () => {
    describe('with babel', () => {
      const { next, isNextStart, skipped } = nextTestSetup({
        files: __dirname,
        skipDeployment: true,
      })

      if (skipped) {
        return
      }

      it('should support babel in app dir', async () => {
        const $ = await next.render$('/')
        expect($('h1').text()).toBe('hello')
      })

      if (isNextStart) {
        it('should contain og package files in middleware', async () => {
          const middleware = await next.readFile('.next/server/middleware.js')
          
          expect(middleware).not.toContain('noto-sans-v27-latin-regular.ttf')
        })
      }
    })
  }
)
