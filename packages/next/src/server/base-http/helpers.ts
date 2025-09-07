import type { BaseNextRequest, BaseNextResponse } from './'
import type { NodeNextRequest, NodeNextResponse } from './node'
import type { WebNextRequest, WebNextResponse } from './web'




export const isWebNextRequest = (req: BaseNextRequest): req is WebNextRequest =>
  process.env.NEXT_RUNTIME === 'edge'


export const isWebNextResponse = (
  res: BaseNextResponse
): res is WebNextResponse => process.env.NEXT_RUNTIME === 'edge'


export const isNodeNextRequest = (
  req: BaseNextRequest
): req is NodeNextRequest => process.env.NEXT_RUNTIME !== 'edge'


export const isNodeNextResponse = (
  res: BaseNextResponse
): res is NodeNextResponse => process.env.NEXT_RUNTIME !== 'edge'
