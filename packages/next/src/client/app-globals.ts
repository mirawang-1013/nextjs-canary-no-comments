
import '../build/polyfills/polyfill-module'


if (process.env.NODE_ENV !== 'production') {
  require('../next-devtools/userspace/app/app-dev-overlay-setup') as typeof import('../next-devtools/userspace/app/app-dev-overlay-setup')
}
