/**
 * Package manager detection utilities.
 * 
 * This module provides functionality to detect which package manager
 * is being used in a project by examining lock files and environment variables.
 */

import fs from 'fs'
import path from 'path'
import { execSync } from 'child_process'

/** Supported package managers */
export type PackageManager = 'npm' | 'pnpm' | 'yarn'

/**
 * Detects the package manager used in a project.
 * 
 * Determines the package manager by checking for lock files, environment variables,
 * and available package manager binaries in the system.
 * 
 * @param baseDir - The base directory to check for lock files
 * @returns The detected package manager
 * 
 * @example
 * ```typescript
 * const pkgManager = getPkgManager(process.cwd())
 * console.log(`Using ${pkgManager}`) // "Using yarn"
 * ```
 */
export function getPkgManager(baseDir: string): PackageManager {
  try {
    // Check for lock files in order of preference
    for (const { lockFile, packageManager } of [
      { lockFile: 'yarn.lock', packageManager: 'yarn' },
      { lockFile: 'pnpm-lock.yaml', packageManager: 'pnpm' },
      { lockFile: 'package-lock.json', packageManager: 'npm' },
    ]) {
      if (fs.existsSync(path.join(baseDir, lockFile))) {
        return packageManager as PackageManager
      }
    }
    
    // Check npm user agent environment variable
    const userAgent = process.env.npm_config_user_agent
    if (userAgent) {
      if (userAgent.startsWith('yarn')) {
        return 'yarn'
      } else if (userAgent.startsWith('pnpm')) {
        return 'pnpm'
      }
    }
    
    // Try to detect available package managers by running version commands
    try {
      execSync('yarn --version', { stdio: 'ignore' })
      return 'yarn'
    } catch {
      execSync('pnpm --version', { stdio: 'ignore' })
      return 'pnpm'
    }
  } catch {
    // Default to npm if all detection methods fail
    return 'npm'
  }
}
