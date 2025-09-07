import { webpack } from 'next/dist/compiled/webpack/webpack'
import { getRspackCore } from './get-rspack'


export default function getWebpackBundler(): typeof webpack {
  return process.env.NEXT_RSPACK ? getRspackCore() : webpack
}
