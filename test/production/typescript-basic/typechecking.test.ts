import * as childProcess from 'child_process'
import path from 'path'
import { FileRef, nextTestSetup } from 'e2e-utils'

describe('typechecking', () => {
  const { next } = nextTestSetup({
    files: new FileRef(path.join(__dirname, 'typechecking')),
    skipStart: true,
  })

  it('should typecheck', async () => {
    const { status, stdout } = childProcess.spawnSync(
      'pnpm',
      ['tsc', '--project', 'tsconfig.json'],
      {
        cwd: next.testDir,
        encoding: 'utf-8',
      }
    )

    if (status !== 0) {
      
      
      
      throw new Error('Typecheck failed: \n' + stdout)
    }
  })
})
