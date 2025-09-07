import { join } from 'path'
import { setupTests } from './util'

const appDir = join(__dirname, '../app')
const imagesDir = join(appDir, '.next', 'cache', 'images')

describe('with minimumCacheTTL of 5 sec', () => {
  setupTests({
    nextConfigImages: {
      
      
      domains: [
        'localhost',
        '127.0.0.1',
        'example.com',
        'assets.vercel.com',
        'image-optimization-test.vercel.app',
      ],
      
      
      minimumCacheTTL: 5,
    },
    appDir,
    imagesDir,
  })
})
