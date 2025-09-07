import type { ClientTraceDataEntry } from './tracer'


export function getTracedMetadata(
  traceData: ClientTraceDataEntry[],
  clientTraceMetadata: string[] | undefined
): ClientTraceDataEntry[] | undefined {
  if (!clientTraceMetadata) return undefined
  return traceData.filter(({ key }) => clientTraceMetadata.includes(key))
}
