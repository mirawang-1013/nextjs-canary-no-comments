
jest.autoMockOff()
const fs = require('fs')
const path = require('path')
const { tmpdir } = require('os')
const transformer = require('../next-lint-to-eslint-cli').default

describe('next-lint-to-eslint-cli', () => {
  let tempDir

  beforeEach(() => {
    
    tempDir = fs.mkdtempSync(path.join(tmpdir(), 'codemod-test-'))
  })

  afterEach(() => {
    
    if (tempDir && fs.existsSync(tempDir)) {
      fs.rmSync(tempDir, { recursive: true, force: true })
    }
  })

  test('transforms correctly using basic data', () => {
    
    const inputPath = path.join(__dirname, '../__testfixtures__/next-lint-to-eslint-cli/basic.input.json')
    const expectedOutputPath = path.join(__dirname, '../__testfixtures__/next-lint-to-eslint-cli/basic.output.json')
    
    const inputContent = fs.readFileSync(inputPath, 'utf8')
    const expectedOutput = fs.readFileSync(expectedOutputPath, 'utf8')

    
    const packageJsonPath = path.join(tempDir, 'package.json')
    const tsConfigPath = path.join(tempDir, 'tsconfig.json')
    
    fs.writeFileSync(packageJsonPath, inputContent)
    fs.writeFileSync(tsConfigPath, '{}') 

    
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {})
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {})
    
    transformer([tempDir], { skipInstall: true })

    
    const actualPackageJson = fs.readFileSync(packageJsonPath, 'utf8')
    expect(JSON.parse(actualPackageJson)).toEqual(JSON.parse(expectedOutput))

    
    const eslintConfigPath = path.join(tempDir, 'eslint.config.mjs')
    expect(fs.existsSync(eslintConfigPath)).toBe(true)
    
    const eslintConfig = fs.readFileSync(eslintConfigPath, 'utf8')
    expect(eslintConfig).toContain('next/core-web-vitals')
    expect(eslintConfig).toContain('next/typescript')
    expect(eslintConfig).toContain('ignores:')

    consoleSpy.mockRestore()
    consoleErrorSpy.mockRestore()
  })

  test('transforms correctly using existing-eslint data', () => {
    
    const inputPath = path.join(__dirname, '../__testfixtures__/next-lint-to-eslint-cli/existing-eslint.input.json')
    const expectedOutputPath = path.join(__dirname, '../__testfixtures__/next-lint-to-eslint-cli/existing-eslint.output.json')
    
    const inputContent = fs.readFileSync(inputPath, 'utf8')
    const expectedOutput = fs.readFileSync(expectedOutputPath, 'utf8')

    
    const packageJsonPath = path.join(tempDir, 'package.json')
    const existingEslintPath = path.join(tempDir, '.eslintrc.json')
    
    fs.writeFileSync(packageJsonPath, inputContent)
    fs.writeFileSync(existingEslintPath, '{"extends": ["next"]}') 

    
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {})
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {})
    
    transformer([tempDir], { skipInstall: true })

    
    const actualPackageJson = fs.readFileSync(packageJsonPath, 'utf8')
    expect(JSON.parse(actualPackageJson)).toEqual(JSON.parse(expectedOutput))

    
    const eslintConfigPath = path.join(tempDir, 'eslint.config.mjs')
    expect(fs.existsSync(eslintConfigPath)).toBe(false)

    
    expect(fs.existsSync(existingEslintPath)).toBe(true)

    consoleSpy.mockRestore()
    consoleErrorSpy.mockRestore()
  })

  test('handles complex script patterns correctly', () => {
    const inputPath = path.join(__dirname, '../__testfixtures__/next-lint-to-eslint-cli/complex-scripts.input.json')
    const expectedOutputPath = path.join(__dirname, '../__testfixtures__/next-lint-to-eslint-cli/complex-scripts.output.json')
    
    const inputContent = fs.readFileSync(inputPath, 'utf8')
    const expectedOutput = fs.readFileSync(expectedOutputPath, 'utf8')

    const packageJsonPath = path.join(tempDir, 'package.json')
    fs.writeFileSync(packageJsonPath, inputContent)

    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {})
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {})
    
    transformer([tempDir], { skipInstall: true })

    const actualPackageJson = fs.readFileSync(packageJsonPath, 'utf8')
    expect(JSON.parse(actualPackageJson)).toEqual(JSON.parse(expectedOutput))

    consoleSpy.mockRestore()
    consoleErrorSpy.mockRestore()
  })

  test('updates existing ES module flat config with AST manipulation', () => {
    const inputPath = path.join(__dirname, '../__testfixtures__/next-lint-to-eslint-cli/existing-flat-config.input.json')
    const expectedOutputPath = path.join(__dirname, '../__testfixtures__/next-lint-to-eslint-cli/existing-flat-config.output.json')
    const eslintConfigFixture = path.join(__dirname, '../__testfixtures__/next-lint-to-eslint-cli/existing-flat-config.eslint.js')
    
    const inputContent = fs.readFileSync(inputPath, 'utf8')
    const expectedOutput = fs.readFileSync(expectedOutputPath, 'utf8')
    const eslintConfigContent = fs.readFileSync(eslintConfigFixture, 'utf8')

    const packageJsonPath = path.join(tempDir, 'package.json')
    const eslintConfigPath = path.join(tempDir, 'eslint.config.js')
    
    fs.writeFileSync(packageJsonPath, inputContent)
    fs.writeFileSync(eslintConfigPath, eslintConfigContent)

    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {})
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {})
    
    transformer([tempDir], { skipInstall: true })

    
    const actualPackageJson = fs.readFileSync(packageJsonPath, 'utf8')
    expect(JSON.parse(actualPackageJson)).toEqual(JSON.parse(expectedOutput))

    
    const updatedConfig = fs.readFileSync(eslintConfigPath, 'utf8')
    expect(updatedConfig).toContain('FlatCompat')
    expect(updatedConfig).toContain('next/core-web-vitals')
    expect(updatedConfig).toContain('no-console') 
    expect(updatedConfig).toContain('semi') 
    expect(updatedConfig).toContain('ignores') 
    expect(updatedConfig).toContain('.next/**') 

    consoleSpy.mockRestore()
    consoleErrorSpy.mockRestore()
  })

  test('updates existing CommonJS flat config with AST manipulation', () => {
    const inputPath = path.join(__dirname, '../__testfixtures__/next-lint-to-eslint-cli/existing-flat-config.input.json')
    const expectedOutputPath = path.join(__dirname, '../__testfixtures__/next-lint-to-eslint-cli/existing-flat-config.output.json')
    const eslintConfigFixture = path.join(__dirname, '../__testfixtures__/next-lint-to-eslint-cli/cjs-flat-config.eslint.cjs')
    
    const inputContent = fs.readFileSync(inputPath, 'utf8')
    const expectedOutput = fs.readFileSync(expectedOutputPath, 'utf8')
    const eslintConfigContent = fs.readFileSync(eslintConfigFixture, 'utf8')

    const packageJsonPath = path.join(tempDir, 'package.json')
    const eslintConfigPath = path.join(tempDir, 'eslint.config.cjs')
    
    fs.writeFileSync(packageJsonPath, inputContent)
    fs.writeFileSync(eslintConfigPath, eslintConfigContent)

    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {})
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {})
    
    transformer([tempDir], { skipInstall: true })

    
    const actualPackageJson = fs.readFileSync(packageJsonPath, 'utf8')
    expect(JSON.parse(actualPackageJson)).toEqual(JSON.parse(expectedOutput))

    
    const updatedConfig = fs.readFileSync(eslintConfigPath, 'utf8')
    expect(updatedConfig).toContain('FlatCompat')
    expect(updatedConfig).toContain('require')
    expect(updatedConfig).toContain('next/core-web-vitals')
    expect(updatedConfig).toContain('quotes') 
    expect(updatedConfig).toContain('indent') 
    expect(updatedConfig).toContain('ignores') 
    expect(updatedConfig).toContain('node_modules/**') 

    consoleSpy.mockRestore()
    consoleErrorSpy.mockRestore()
  })

  test('handles package.json without scripts section', () => {
    const inputPath = path.join(__dirname, '../__testfixtures__/next-lint-to-eslint-cli/no-scripts.input.json')
    const expectedOutputPath = path.join(__dirname, '../__testfixtures__/next-lint-to-eslint-cli/no-scripts.output.json')
    
    const inputContent = fs.readFileSync(inputPath, 'utf8')
    const expectedOutput = fs.readFileSync(expectedOutputPath, 'utf8')

    const packageJsonPath = path.join(tempDir, 'package.json')
    fs.writeFileSync(packageJsonPath, inputContent)

    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {})
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {})
    
    transformer([tempDir], { skipInstall: true })

    
    const actualPackageJson = fs.readFileSync(packageJsonPath, 'utf8')
    expect(JSON.parse(actualPackageJson)).toEqual(JSON.parse(expectedOutput))

    
    const eslintConfigPath = path.join(tempDir, 'eslint.config.mjs')
    expect(fs.existsSync(eslintConfigPath)).toBe(true)

    consoleSpy.mockRestore()
    consoleErrorSpy.mockRestore()
  })

  test('preserves existing eslint dependencies', () => {
    const packageJson = {
      name: 'app-with-eslint',
      scripts: {
        lint: 'next lint'
      },
      dependencies: {
        next: '15.0.0'
      },
      devDependencies: {
        eslint: '^8.57.0',
        'eslint-config-next': '14.2.0'
      }
    }

    const packageJsonPath = path.join(tempDir, 'package.json')
    fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2))

    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {})
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {})
    
    transformer([tempDir], { skipInstall: true })

    const actualPackageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'))
    
    
    expect(actualPackageJson.devDependencies.eslint).toBe('^8.57.0')
    expect(actualPackageJson.devDependencies['eslint-config-next']).toBe('14.2.0')
    
    expect(actualPackageJson.devDependencies['@eslint/eslintrc']).toBe('^3')

    consoleSpy.mockRestore()
    consoleErrorSpy.mockRestore()
  })

  test('handles TypeScript config files', () => {
    const packageJson = {
      name: 'app-with-ts-config',
      scripts: {
        lint: 'next lint'
      },
      dependencies: {
        next: '15.0.0'
      }
    }

    const packageJsonPath = path.join(tempDir, 'package.json')
    const eslintConfigPath = path.join(tempDir, 'eslint.config.ts')
    
    fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2))
    fs.writeFileSync(eslintConfigPath, 'export default []')

    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {})
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {})
    const consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {})
    
    transformer([tempDir], { skipInstall: true })

    
    expect(consoleWarnSpy).toHaveBeenCalledWith(
      expect.anything(),
      expect.stringContaining('TypeScript config files require manual migration')
    )

    consoleSpy.mockRestore()
    consoleErrorSpy.mockRestore()
    consoleWarnSpy.mockRestore()
  })

  test('handles missing package.json gracefully', () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {})
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {})
    
    transformer([tempDir], { skipInstall: true })

    expect(consoleErrorSpy).toHaveBeenCalledWith('Error: package.json not found in the specified directory')

    consoleSpy.mockRestore()
    consoleErrorSpy.mockRestore()
  })

  test('handles missing directory argument', () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {})
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {})
    
    transformer([], { skipInstall: true })

    expect(consoleErrorSpy).toHaveBeenCalledWith('Error: Please specify a directory path')

    consoleSpy.mockRestore()
    consoleErrorSpy.mockRestore()
  })

  test('creates JavaScript config for non-TypeScript projects', () => {
    const packageJson = {
      name: 'js-app',
      scripts: {
        lint: 'next lint'
      },
      dependencies: {
        next: '15.0.0',
        react: '^18.0.0'
      }
    }

    const packageJsonPath = path.join(tempDir, 'package.json')
    fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2))

    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {})
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {})
    
    transformer([tempDir], { skipInstall: true })

    
    const eslintConfigPath = path.join(tempDir, 'eslint.config.mjs')
    const eslintConfig = fs.readFileSync(eslintConfigPath, 'utf8')
    
    expect(eslintConfig).toContain('next/core-web-vitals')
    expect(eslintConfig).not.toContain('next/typescript')

    consoleSpy.mockRestore()
    consoleErrorSpy.mockRestore()
  })

  test('adds ignores even when Next.js configs are already present', () => {
    const existingConfig = `
import { FlatCompat } from "@eslint/eslintrc"
const compat = new FlatCompat({ baseDirectory: __dirname })
export default [
  ...compat.extends("next/core-web-vitals"),
  { rules: { "no-console": "warn" } }
]`

    const packageJson = {
      name: 'app-with-next-config',
      scripts: {
        lint: 'next lint'
      },
      dependencies: {
        next: '15.0.0'
      }
    }

    const packageJsonPath = path.join(tempDir, 'package.json')
    const eslintConfigPath = path.join(tempDir, 'eslint.config.js')
    
    fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2))
    fs.writeFileSync(eslintConfigPath, existingConfig)

    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {})
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {})
    
    transformer([tempDir], { skipInstall: true })

    
    const updatedConfig = fs.readFileSync(eslintConfigPath, 'utf8')
    expect(updatedConfig).toContain('ignores')
    expect(updatedConfig).toContain('.next/**')
    expect(updatedConfig).toContain('node_modules/**')

    consoleSpy.mockRestore()
    consoleErrorSpy.mockRestore()
  })

  test('handles scripts with paths containing spaces', () => {
    const packageJson = {
      name: 'app-with-spaces',
      scripts: {
        lint: 'next lint --dir "src/my components" --file "test file.js"'
      },
      dependencies: {
        next: '15.0.0'
      }
    }

    const packageJsonPath = path.join(tempDir, 'package.json')
    fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2))

    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {})
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {})
    
    transformer([tempDir], { skipInstall: true })

    const actualPackageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'))
    expect(actualPackageJson.scripts.lint).toBe('eslint "src/my components" "test file.js"')

    consoleSpy.mockRestore()
    consoleErrorSpy.mockRestore()
  })

  test('does not duplicate ignores if already present', () => {
    const packageJson = {
      name: 'app-with-existing-ignores',
      scripts: {
        lint: 'next lint'
      },
      dependencies: {
        next: '15.0.0'
      }
    }

    const existingConfig = `export default [
  {
    ignores: ["dist/**", "coverage/**"]
  },
  {
    rules: {
      "no-unused-vars": "warn"
    }
  }
]`

    const packageJsonPath = path.join(tempDir, 'package.json')
    const eslintConfigPath = path.join(tempDir, 'eslint.config.js')
    
    fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2))
    fs.writeFileSync(eslintConfigPath, existingConfig)

    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {})
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {})
    
    transformer([tempDir], { skipInstall: true })

    const updatedConfig = fs.readFileSync(eslintConfigPath, 'utf8')
    
    
    expect(updatedConfig).toContain('next/core-web-vitals')
    
    
    expect(updatedConfig).toContain('dist/**')
    expect(updatedConfig).toContain('coverage/**')
    
    
    expect(updatedConfig).toContain('.next/**') 
    expect(updatedConfig).toContain('node_modules/**') 
    
    consoleSpy.mockRestore()
    consoleErrorSpy.mockRestore()
  })

  test('handles unsupported flags with warnings', () => {
    const packageJson = {
      name: 'app-with-unsupported-flags',
      scripts: {
        lint: 'next lint --rulesdir ./custom-rules --ext .js,.jsx'
      },
      dependencies: {
        next: '15.0.0'
      }
    }

    const packageJsonPath = path.join(tempDir, 'package.json')
    fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2))

    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {})
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {})
    
    transformer([tempDir], { skipInstall: true })

    
    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('--rulesdir is not supported in ESLint v9'))
    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('--ext is not needed in ESLint v9'))

    
    const actualPackageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'))
    expect(actualPackageJson.scripts.lint).toBe('eslint .')

    consoleSpy.mockRestore()
    consoleErrorSpy.mockRestore()
  })
})