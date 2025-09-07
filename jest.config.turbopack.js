const createJestDefaultConfig = require('./jest.config.js')

module.exports = async function createConfig() {
  const jestDefaultConfig = await createJestDefaultConfig()
  
  const customConfig = {
    ...jestDefaultConfig,
    displayName: 'Turbopack',
    setupFiles: [
      ...(jestDefaultConfig.setupFiles ?? []),
      '<rootDir>/jest-setup-files.turbopack.js',
    ],
  }

  return customConfig
}
