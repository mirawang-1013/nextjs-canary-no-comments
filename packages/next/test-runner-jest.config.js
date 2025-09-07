
const { getJestConfig } = require('@storybook/test-runner')


const testRunnerConfig = getJestConfig()


module.exports = {
  ...testRunnerConfig,
  
  rootDir: '<rootDir>/../src/next-devtools/dev-overlay/',
  testMatch: ['**/*.stories.tsx', '**/*.test.tsx'],
}
