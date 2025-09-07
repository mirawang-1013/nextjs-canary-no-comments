
import HttpsProxyAgent from 'next/dist/compiled/https-proxy-agent'

import HttpProxyAgent from 'next/dist/compiled/http-proxy-agent'
import type { Agent } from 'https'


export function getProxyAgent(): Agent | undefined {
  const httpsProxy = process.env['https_proxy'] || process.env['HTTPS_PROXY']
  if (httpsProxy) {
    return new HttpsProxyAgent(httpsProxy)
  }

  const httpProxy = process.env['http_proxy'] || process.env['HTTP_PROXY']
  if (httpProxy) {
    return new HttpProxyAgent(httpProxy)
  }
}
