declare global {
  interface Window {
    __NEXT_HMR_LATENCY_CB: ((latencyMs: number) => void) | undefined
  }
}


export default function reportHmrLatency(
  sendMessage: (message: string) => void,
  updatedModules: ReadonlyArray<string | number>,
  startMsSinceEpoch: number,
  endMsSinceEpoch: number,
  hasUpdate: boolean = true
) {
  const latencyMs = endMsSinceEpoch - startMsSinceEpoch
  console.log(`[Fast Refresh] done in ${latencyMs}ms`)
  if (!hasUpdate) {
    return
  }
  sendMessage(
    JSON.stringify({
      event: 'client-hmr-latency',
      id: window.__nextDevClientId,
      startTime: startMsSinceEpoch,
      endTime: endMsSinceEpoch,
      page: window.location.pathname,
      updatedModules,
      
      
      isPageHidden: document.visibilityState === 'hidden',
    })
  )
  if (self.__NEXT_HMR_LATENCY_CB) {
    self.__NEXT_HMR_LATENCY_CB(latencyMs)
  }
}
