import { RSC_CONTENT_TYPE_HEADER } from '../../client/components/app-router-headers'
import RenderResult, { type RenderResultMetadata } from '../render-result'


export class FlightRenderResult extends RenderResult {
  constructor(
    response: string | ReadableStream<Uint8Array>,
    metadata: RenderResultMetadata = {}
  ) {
    super(response, { contentType: RSC_CONTENT_TYPE_HEADER, metadata })
  }
}
