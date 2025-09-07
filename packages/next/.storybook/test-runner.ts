import type { TestRunnerConfig } from '@storybook/test-runner'
import { injectAxe, checkA11y } from 'axe-playwright'


const config: TestRunnerConfig = {
  async preVisit(page) {
    await injectAxe(page)
  },
  async postVisit(page) {
    await checkA11y(page, 'nextjs-portal', {
      detailedReport: true,
      detailedReportOptions: {
        html: true,
      },
      
      
      verbose: false,
    })
  },
}

export default config
