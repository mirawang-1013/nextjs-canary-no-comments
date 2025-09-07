
import spawn from 'cross-spawn'
import type { PackageManager } from './get-pkg-manager'


export async function runTypegen(
  packageManager: PackageManager
): Promise<void> {
  return new Promise((resolve, reject) => {
    
    let command: string
    let args: string[]

    switch (packageManager) {
      case 'npm':
        command = 'npm'
        args = ['exec', 'next', '--', 'typegen']
        break
      case 'yarn':
        command = 'yarn'
        args = ['exec', 'next', '--', 'typegen']
        break
      case 'pnpm':
        command = 'pnpm'
        args = ['exec', 'next', '--', 'typegen']
        break
      case 'bun':
        command = 'bun'
        
        
        args = ['next', 'typegen']
        break
      default:
        packageManager satisfies never
        throw new Error(`Unsupported package manager: ${packageManager}`)
    }

    const child = spawn(command, args, {
      stdio: 'inherit',
      env: {
        ...process.env,
      },
    })

    child.on('close', (code) => {
      if (code !== 0) {
        reject(new Error(`next typegen exited with code ${code}`))
        return
      }
      resolve()
    })
  })
}
